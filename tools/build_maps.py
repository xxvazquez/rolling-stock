#!/usr/bin/env python3
"""Draw the maps: read tools/maps.json, fetch open map data, write data/map-paths.js.

    python3 tools/build_maps.py [cache folder]

Downloads are kept in tools/cache (about 50 MB, ignored by git) and reused.
City maps and the railways of today come from OpenStreetMap through the Overpass API, the outline and rivers of a country from Natural Earth.
Natural Earth also has old railways, so a key line without tracks today follows those. "fast" asks OpenStreetMap for high-speed lines.
Needs Python 3.9 or later and nothing else.
"""
import heapq
import json
import math
import sys
import time
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tools" / "cache"
OVERPASS = "https://overpass-api.de/api/interpreter"
NATURAL_EARTH = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/{}.geojson"
AGENT = {"User-Agent": "wagonarium-map-builder/1.0"}
WIDTH = 1000  # every map is drawn this wide


# ---- Downloads

def fetch(name, url, query=None):
    """Return a JSON file from the cache, downloading it first if needed."""
    path = CACHE / f"{name}.json"
    if not path.exists():
        print("downloading", name)
        CACHE.mkdir(parents=True, exist_ok=True)
        body = urllib.parse.urlencode({"data": query}).encode() if query else None
        with urllib.request.urlopen(urllib.request.Request(url, body, AGENT), timeout=180) as reply:
            path.write_bytes(reply.read())
        if query:
            time.sleep(8)  # the public server asks for a pause between queries
    return json.loads(path.read_text(encoding="utf-8"))


# ---- Geometry

def simplify(points, error):
    """Ramer-Douglas-Peucker: drop points closer than error to the line."""
    if len(points) < 3:
        return points
    if len(points) > 3 and points[0] == points[-1]:  # a ring has no ends, so do each half
        half = len(points) // 2
        return simplify(points[:half + 1], error)[:-1] + simplify(points[half:], error)
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    length = math.hypot(dx, dy)

    def gap(p):
        if not length:
            return math.dist(p, points[0])
        return abs(dy * (p[0] - x1) - dx * (p[1] - y1)) / length

    far = max(range(1, len(points) - 1), key=lambda i: gap(points[i]))
    if gap(points[far]) <= error:
        return [points[0], points[-1]]
    return simplify(points[:far + 1], error)[:-1] + simplify(points[far:], error)


def svg(points, error, closed=False, digits=0):
    points = simplify(points, error)
    return "M" + "L".join(f"{round(x, digits):g} {round(y, digits):g}" for x, y in points) + ("Z" if closed else "")


def join(ways):
    """Join ways that share an end into longer lines."""
    ways, lines = [list(map(tuple, w)) for w in ways], []
    while ways:
        line, grew = ways.pop(0), True
        while grew:
            grew = False
            for i, way in enumerate(ways):
                if line[-1] == way[0]:
                    line += way[1:]
                elif line[-1] == way[-1]:
                    line += way[::-1][1:]
                elif line[0] == way[-1]:
                    line = way[:-1] + line
                elif line[0] == way[0]:
                    line = way[::-1][:-1] + line
                else:
                    continue
                ways.pop(i)
                grew = True
                break
        lines.append(line)
    return lines


def projection(bbox, middle):
    """Flat map with true proportions at the middle latitude. Returns (project, height)."""
    west, south, east, north = bbox
    squeeze = math.cos(math.radians(middle))
    scale = WIDTH / ((east - west) * squeeze)
    return lambda lon, lat: ((lon - west) * squeeze * scale, (north - lat) * scale), round((north - south) * scale)


# ---- Routes along real tracks

def network(ways, digits):
    graph = defaultdict(dict)
    for way in ways:
        nodes = [tuple(round(v, digits) for v in p) for p in way]
        for a, b in zip(nodes, nodes[1:]):
            if a != b:
                graph[a][b] = graph[b][a] = math.dist(a, b)
    return graph


def bridge(graph, reach=1.6):
    """Link nodes that nearly touch, at a cost, so that gaps between ways do not stop a route."""
    cells = defaultdict(list)
    for a in list(graph):
        x, y = int(a[0] // reach), int(a[1] // reach)
        for b in [b for i in (-1, 0, 1) for j in (-1, 0, 1) for b in cells.get((x + i, y + j), ())]:
            if abs(a[0] - b[0]) < reach and abs(a[1] - b[1]) < reach and b not in graph[a]:
                graph[a][b] = graph[b][a] = math.dist(a, b) * 3 + .5
        cells[x, y].append(a)


def route(graph, start, end, detour, snap=math.inf):
    """Shortest path along the graph, or nothing (with a warning) if there is no sensible one."""
    first, last = (min(graph, key=lambda n: math.dist(n, p)) for p in (start, end))
    best, before, queue = {first: 0}, {}, [(0, first)]
    while queue:
        cost, node = heapq.heappop(queue)
        if node == last:
            break
        if cost > best[node]:
            continue
        for near, step in graph[node].items():
            if cost + step < best.get(near, math.inf):
                best[near], before[near] = cost + step, node
                heapq.heappush(queue, (cost + step, near))
    if last in best and max(math.dist(first, start), math.dist(last, end)) < snap:
        path = [last]
        while path[-1] != first:
            path.append(before[path[-1]])
        path.reverse()
        if sum(map(math.dist, path, path[1:])) <= detour * math.dist(start, end):
            return path
    print("warning: no sensible way from", start, "to", end)
    return []


def single(ways, reach):
    """Draw tracks that run side by side once. reach is how near they have to be."""
    graph, seen, chains = network(ways, 1), set(), []
    for start in sorted(graph, key=lambda n: len(graph[n]) == 2):  # from junctions and ends first, then what is left: rings
        for step in graph[start]:
            if (start, step) in seen:
                continue
            chain = [start, step]
            seen |= {(start, step), (step, start)}
            while len(graph[chain[-1]]) == 2:
                after = next((n for n in graph[chain[-1]] if (chain[-1], n) not in seen), None)
                if after is None:
                    break
                seen |= {(chain[-1], after), (after, chain[-1])}
                chain.append(after)
            chains.append(chain)
    length = lambda line: sum(map(math.dist, line, line[1:]))
    kept, cells = [], defaultdict(list)

    def drawn(p):
        """The nearest point that is already drawn, if there is one within reach."""
        x, y = int(p[0] // reach), int(p[1] // reach)
        close = [q for i in (-1, 0, 1) for j in (-1, 0, 1) for q in cells.get((x + i, y + j), ()) if math.dist(p, q) < reach]
        return min(close, key=lambda q: math.dist(p, q), default=None)

    for chain in sorted(chains, key=length, reverse=True):
        dense = [chain[0]]
        for a, b in zip(chain, chain[1:]):
            n = math.ceil(math.dist(a, b) / (reach / 2))
            dense += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
        piece, pieces = [], []
        for p in dense:
            twin = drawn(p)
            if twin is None:
                piece.append(p)
            elif piece and len(piece) > 1:
                pieces.append(piece + [twin])
                piece = [twin]
            else:
                piece = [twin]
        if len(piece) > 1:
            pieces.append(piece)
        kept += pieces
        for p in (p for piece in pieces for p in piece):
            cells[int(p[0] // reach), int(p[1] // reach)].append(p)
    return join(kept)


# ---- Maps

def city(name, cfg):
    project, height = projection(cfg["bbox"], cfg["middle"])
    data = {key: fetch(f"{name}-{key}", OVERPASS, query)["elements"] for key, query in cfg["queries"].items()}
    points = lambda item: [project(p["lon"], p["lat"]) for p in item["geometry"]]
    members = lambda rel, role: join([points(m) for m in rel["members"] if m["type"] == "way" and (m.get("role") or "") == role])

    def middle(item):
        """The place of a station, which is a point or the outline of a building."""
        box = item.get("bounds")
        return project((box["minlon"] + box["maxlon"]) / 2, (box["minlat"] + box["maxlat"]) / 2) if box else project(item["lon"], item["lat"])

    # Lines are numbers, such as 1 for M1, except those with a name of their own, such as R.
    number = lambda line: int(line) if line.isdigit() else line
    ref = lambda line: cfg.get("prefix", "M") + line if line.isdigit() else line
    border = next(e for e in data["river"] if e["type"] == "relation")
    stations = sorted((e for e in data["metro"] if e["tags"]["railway"] == "station"), key=lambda e: e["type"] == "node")
    tracks = [e for e in data["metro"] if e["type"] == "way" and e["tags"]["railway"] != "station"]
    where = {stop: project(*at) for stop, at in cfg.get("places", {}).items()}
    for clean in (lambda stop: stop.replace("-", " "), str):
        where.update({clean(e["tags"]["name"]): middle(e) for e in stations})
    out = {
        "w": WIDTH, "h": height,
        "river": "".join(svg(w, 1.2) for w in join([points(e) for e in data["river"] if e["type"] == "way"])),
        "city": "".join(svg(w, 1.5, w[0] == w[-1]) for w in members(border, "outer")),
        "stations": [], "metro": [], **({"planned": {"stations": [], "metro": []}} if "planned" in cfg else {}),
    }
    if "tram" in data:
        out["tram"] = "".join(svg(w, 1, digits=1) for w in join([points(e) for e in data["tram"]]))
    if "wkd" in data:
        out["wkd"] = "".join(svg(w, 1) for w in members(next(e for e in data["wkd"] if cfg["suburban"] in e["tags"]["name"]), ""))
    # A stretch can be older than its stations: it belonged to another line, or trains passed where a stop was added later.
    earlier = cfg.get("earlier", [])
    for line, openings in cfg["metro"].items():
        stops = [(stop, date, tuple(round(v, 1) for v in where[stop])) for date, names in openings for stop in names]
        out["stations"] += [[stop, number(line), date, *at] for stop, date, at in stops]
        skip = set(cfg["skipRefs"]) | {ref(other) for other in cfg["metro"] if other != line}
        graph = network([points(e) for e in tracks if e["tags"].get("ref") not in skip], 3)
        bridge(graph)
        ring = stops[:1] if line in cfg.get("loops", []) else []
        for (stop_a, date_a, a), (stop_b, date_b, b) in zip(stops, stops[1:] + ring):
            first = min([max(date_a, date_b), *(run["from"] for run in earlier if {stop_a, stop_b} in map(set, zip(run["track"], run["track"][1:])))])
            out["metro"].append([number(line), first, svg([a, *route(graph, a, b, 2)[1:-1], b], .8, digits=1)])
    if earlier:
        out["earlier"] = [[stop, number(run["line"]), run["from"]] for run in earlier for stop in run.get("stops", [])]
    if "closed" in cfg:
        out["closed"] = cfg["closed"]
    # Planned lines have no dates. A stop that is already open keeps its place, so the lines meet in one dot.
    ahead = {e["tags"]["name"]: project(e["lon"], e["lat"]) for e in data.get("planned", []) if e["type"] == "node"}
    for line, names in cfg.get("planned", {}).items():
        stops = [tuple(round(v, 1) for v in (where.get(stop) or ahead[stop])) for stop in names]
        out["planned"]["stations"] += [[cfg["rename"].get(stop, stop), number(line), *at] for stop, at in zip(names, stops)]
        own = [ref(line), *([None] if cfg.get("unnumbered") else [])]
        graph = network([points(e) for e in [e for e in data["planned"] if e["type"] == "way"] + tracks if e["tags"].get("ref") in own], 3)
        bridge(graph)
        for a, b in zip(stops, stops[1:]):
            out["planned"]["metro"].append([number(line), svg([a, *route(graph, a, b, 2)[1:-1], b], .8, digits=1)])
    return out


def country(name, cfg):
    project, height = projection(cfg["bbox"], cfg["middle"])
    west, south, east, north = cfg["bbox"]
    inside = lambda p: west - .4 < p[0] < east + .4 and south - .4 < p[1] < north + .4
    layer = lambda file: [f for f in fetch(file, NATURAL_EARTH.format(file))["features"] if f["geometry"]]
    flat = lambda line: [project(*p[:2]) for p in line]

    def parts(feature):
        shape = feature["geometry"]
        return shape["coordinates"] if shape["type"].startswith("Multi") else [shape["coordinates"]]

    land = next(f for f in layer("ne_50m_admin_0_countries") if f["properties"]["ADM0_A3"] == cfg["country"])
    rivers = [f for f in layer("ne_10m_rivers_lake_centerlines") if (f["properties"].get("name_en") or f["properties"].get("name")) in cfg["rivers"]]
    rails = [flat(line) for f in layer("ne_10m_railroads") for line in parts(f) if any(map(inside, line))]
    place = {town: project(*at) for town, at in cfg["places"].items()}
    tracks = fetch(f"{name}-today", OVERPASS, cfg["today"])["elements"]
    points = lambda way: [project(p["lon"], p["lat"]) for p in way["geometry"]]
    now, old, fast = network(single([points(way) for way in tracks if way["tags"]["railway"] == "rail" and ("fast" not in cfg or way["tags"].get("highspeed") != "yes")], 1), 1), network(rails, 1), {}
    bridge(now, 4)  # stations are often drawn without their tracks
    if "fast" in cfg:
        fast = network([[project(p["lon"], p["lat"]) for p in e["geometry"]] for e in fetch(f"{name}-fast", OVERPASS, cfg["fast"])["elements"]], 1)
    lines, detour = [], cfg.get("detour", 1.35)  # real tracks bend more than those of Natural Earth, so they may be longer
    for line in cfg["lines"]:
        legs = [(place[a], place[b]) for chain in line["via"] for a, b in zip(chain, chain[1:])]
        follow = lambda a, b: route(fast, a, b, detour, 9) if line.get("fast") else route(now, a, b, detour * 1.25, 9) or route(old, a, b, detour, 9)
        lines.append([line["year"], line["id"], "".join(svg([a, *follow(a, b), b], .7) for a, b in legs), *(["fast"] if line.get("fast") else [])])
    # Planned lines follow the routes drawn in OpenStreetMap, and today's tracks where they will use them.
    # A plan that names only towns, not a route, is drawn straight from town to town.
    planned = []
    if "planned" in cfg:
        ahead = network([[project(p["lon"], p["lat"]) for p in e["geometry"]] for e in fetch(f"{name}-future", OVERPASS, cfg["future"])["elements"]], 1)
        bridge(ahead, 10)  # the drawn routes have gaps; where one is longer, a straight line is used
        for line in cfg["planned"]:
            legs = [(graph, place[a], place[b]) for key, graph in (("via", ahead), ("today", now), ("straight", None)) for chain in line.get(key, []) for a, b in zip(chain, chain[1:])]
            planned.append([line["id"], "".join(svg([a, *(route(graph, a, b, cfg.get("detour", 1.35), 9) if graph else []), b], .7) for graph, a, b in legs), *(["later"] if line.get("later") else [])])
    return {
        "w": WIDTH, "h": height,
        "land": "".join(svg(flat(polygon[0]), .8, True) for polygon in parts(land)),
        "rivers": "".join(svg(flat(filter(inside, line)), 1) for f in rivers for line in parts(f) if sum(map(inside, line)) > 2),
        "rail": "".join(svg(line, .8) for line in single(map(points, tracks), 1.6)),
        "lines": lines,
        **({"planned": planned} if planned else {}),
        "cities": [[town, *map(round, place[town])] for town in cfg["show"]],
    }


def main():
    config = json.loads((ROOT / "tools" / "maps.json").read_text(encoding="utf-8"))
    maps = {name: {"city": city, "country": country}[cfg["kind"]](name, cfg) for name, cfg in config.items()}
    body = json.dumps(maps, ensure_ascii=False, separators=(",", ":")).replace("],[", "],\n[")
    target = ROOT / "data" / "map-paths.js"
    target.write_text("// Generated by tools/build_maps.py; do not edit by hand.\n"
                      "// Map data © OpenStreetMap contributors (ODbL) and Natural Earth (public domain).\n"
                      f"const MAPS = {body};\n", encoding="utf-8")
    print("wrote", target.relative_to(ROOT), target.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
