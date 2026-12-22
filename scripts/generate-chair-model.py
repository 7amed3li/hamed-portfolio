#!/usr/bin/env python3
"""Generate the locally-made armchair GLB used by the Three.js article series.

No client asset: geometry and textures are procedural. Named meshes:
seat, back, arm-left, arm-right (fabric) and frame (wood).
"""
import io, json, math, struct
from PIL import Image, ImageDraw

# ---------- textures ----------
def fabric_texture(size=1024):
    img = Image.new('RGB', (size, size), (214, 214, 214))
    d = ImageDraw.Draw(img)
    step = 4
    for y in range(0, size, step):
        shade = 198 + ((y // step) % 2) * 22
        d.line([(0, y), (size, y)], fill=(shade, shade, shade), width=2)
    for x in range(0, size, step):
        shade = 188 + ((x // step) % 2) * 18
        d.line([(x, 0), (x, size)], fill=(shade, shade, shade), width=1)
    buf = io.BytesIO(); img.save(buf, 'PNG'); return buf.getvalue()

def wood_texture(size=1024):
    img = Image.new('RGB', (size, size), (196, 168, 140))
    d = ImageDraw.Draw(img)
    for x in range(size):
        wave = math.sin(x * 0.045) * 14 + math.sin(x * 0.011 + 1.7) * 22
        v = int(178 + wave)
        d.line([(x, 0), (x, size)], fill=(v, int(v * 0.82), int(v * 0.62)))
    for i in range(26):
        x = (i * 173) % size
        d.line([(x, 0), (x + 18, size)], fill=(150, 118, 86), width=2)
    buf = io.BytesIO(); img.save(buf, 'PNG'); return buf.getvalue()

# ---------- geometry helpers ----------
def rounded_box(w, h, dpt, r, seg=18):
    """Subdivided box with rounded corners (superellipsoid blend)."""
    pos, nor, uv, idx = [], [], [], []
    # six faces, each a grid; corner rounding via clamp projection
    faces = [
        ((0,0,1),(1,0,0),(0,1,0)), ((0,0,-1),(-1,0,0),(0,1,0)),
        ((1,0,0),(0,0,-1),(0,1,0)), ((-1,0,0),(0,0,1),(0,1,0)),
        ((0,1,0),(1,0,0),(0,0,-1)), ((0,-1,0),(1,0,0),(0,0,1)),
    ]
    half = (w/2, h/2, dpt/2)
    for n, u, v in faces:
        base = len(pos)
        nu = seg; nv = seg
        for j in range(nv + 1):
            for i in range(nu + 1):
                a = i / nu * 2 - 1; b = j / nv * 2 - 1
                p = [n[k]*1 + u[k]*a + v[k]*b for k in range(3)]
                # scale to half extents
                p = [p[k] * half[k] for k in range(3)]
                # round: pull points near edges toward inner box sphere
                inner = [max(-(half[k]-r), min(half[k]-r, p[k])) for k in range(3)]
                diff = [p[k] - inner[k] for k in range(3)]
                length = math.sqrt(sum(c*c for c in diff)) or 1
                if length > r:
                    p = [inner[k] + diff[k] / length * r for k in range(3)]
                    diff = [p[k] - inner[k] for k in range(3)]
                    length = math.sqrt(sum(c*c for c in diff)) or 1
                normal = [diff[k] / length for k in range(3)] if length > 1e-6 else list(n)
                pos.append(p); nor.append(normal); uv.append((i/nu*2, j/nv*2))
        for j in range(nv):
            for i in range(nu):
                a = base + j*(nu+1)+i; b = a+1; c = a+nu+1; dd = c+1
                idx += [a, c, b, b, c, dd]
    return pos, nor, uv, idx

def tapered_cylinder(r_top, r_bot, h, seg=20, rings=6):
    pos, nor, uv, idx = [], [], [], []
    for j in range(rings + 1):
        t = j / rings; y = -h/2 + t*h; r = r_bot + (r_top - r_bot) * t
        for i in range(seg + 1):
            a = i / seg * math.tau
            pos.append([math.cos(a)*r, y, math.sin(a)*r])
            nor.append([math.cos(a), 0.12, math.sin(a)])
            uv.append((i/seg*2, t*2))
    for j in range(rings):
        for i in range(seg):
            a = j*(seg+1)+i; b = a+1; c = a+seg+1; dd = c+1
            idx += [a, b, c, b, dd, c]
    # caps
    for sign, y, r in ((1, h/2, r_top), (-1, -h/2, r_bot)):
        base = len(pos); pos.append([0, y, 0]); nor.append([0, sign, 0]); uv.append((0.5, 0.5))
        for i in range(seg + 1):
            a = i / seg * math.tau
            pos.append([math.cos(a)*r, y, math.sin(a)*r]); nor.append([0, sign, 0]); uv.append((0.5+math.cos(a)*0.5, 0.5+math.sin(a)*0.5))
        for i in range(seg):
            if sign > 0: idx += [base, base+1+i, base+2+i]
            else: idx += [base, base+2+i, base+1+i]
    return pos, nor, uv, idx

def transform(geo, tx=0, ty=0, tz=0, rx=0, rz=0):
    pos, nor, uv, idx = geo
    def rot(p):
        x, y, z = p
        if rx:
            y, z = y*math.cos(rx)-z*math.sin(rx), y*math.sin(rx)+z*math.cos(rx)
        if rz:
            x, y = x*math.cos(rz)-y*math.sin(rz), x*math.sin(rz)+y*math.cos(rz)
        return [x+tx, y+ty, z+tz]
    def rotn(p):
        x, y, z = p
        if rx:
            y, z = y*math.cos(rx)-z*math.sin(rx), y*math.sin(rx)+z*math.cos(rx)
        if rz:
            x, y = x*math.cos(rz)-y*math.sin(rz), x*math.sin(rz)+y*math.cos(rz)
        l = math.sqrt(x*x+y*y+z*z) or 1
        return [x/l, y/l, z/l]
    return [rot(p) for p in pos], [rotn(p) for p in nor], uv, idx

def merge(geos):
    pos, nor, uv, idx = [], [], [], []
    for p, n, u, i in geos:
        base = len(pos); pos += p; nor += n; uv += u; idx += [x+base for x in i]
    return pos, nor, uv, idx

# ---------- chair parts (metres, floor at y=0) ----------
seat = transform(rounded_box(0.62, 0.16, 0.58, 0.055, seg=26), ty=0.47)
back = transform(rounded_box(0.60, 0.62, 0.15, 0.055, seg=26), ty=0.82, tz=-0.27, rx=-0.10)
arm_l = transform(rounded_box(0.13, 0.30, 0.56, 0.045, seg=20), tx=-0.375, ty=0.62)
arm_r = transform(rounded_box(0.13, 0.30, 0.56, 0.045, seg=20), tx=0.375, ty=0.62)
frame_parts = []
for sx in (-1, 1):
    for sz in (-1, 1):
        frame_parts.append(transform(tapered_cylinder(0.026, 0.018, 0.42, seg=24, rings=8),
                                     tx=sx*0.30, ty=0.21, tz=sz*0.24, rz=sx*0.05, rx=-sz*0.04))
frame_parts.append(transform(rounded_box(0.66, 0.07, 0.56, 0.02, seg=10), ty=0.40))   # seat rail box
frame_parts.append(transform(rounded_box(0.05, 0.34, 0.05, 0.015, seg=8), tx=-0.30, ty=0.60, tz=-0.27, rx=-0.10))
frame_parts.append(transform(rounded_box(0.05, 0.34, 0.05, 0.015, seg=8), tx=0.30, ty=0.60, tz=-0.27, rx=-0.10))
frame = merge(frame_parts)

meshes = [
    ('seat', seat, 0), ('back', back, 0), ('arm-left', arm_l, 0), ('arm-right', arm_r, 0),
    ('frame', frame, 1),
]

# ---------- GLB assembly ----------
bin_chunks = []
buffer_views = []
accessors = []

def add_view(data, target=None):
    offset = sum(len(c) for c in bin_chunks)
    pad = (4 - offset % 4) % 4
    if pad: bin_chunks.append(b'\x00' * pad); offset += pad
    bin_chunks.append(data)
    view = {'buffer': 0, 'byteOffset': offset, 'byteLength': len(data)}
    if target: view['target'] = target
    buffer_views.append(view)
    return len(buffer_views) - 1

def add_accessor(view, comp_type, count, typ, minv=None, maxv=None):
    acc = {'bufferView': view, 'componentType': comp_type, 'count': count, 'type': typ}
    if minv is not None: acc['min'] = minv; acc['max'] = maxv
    accessors.append(acc)
    return len(accessors) - 1

gltf_meshes, nodes = [], []
total_tris = 0
for name, (pos, nor, uv, idx), material in meshes:
    total_tris += len(idx) // 3
    pos_data = b''.join(struct.pack('<3f', *p) for p in pos)
    nor_data = b''.join(struct.pack('<3f', *n) for n in nor)
    uv_data = b''.join(struct.pack('<2f', *t) for t in uv)
    idx_data = b''.join(struct.pack('<I', i) for i in idx)
    minv = [min(p[k] for p in pos) for k in range(3)]
    maxv = [max(p[k] for p in pos) for k in range(3)]
    attrs = {
        'POSITION': add_accessor(add_view(pos_data, 34962), 5126, len(pos), 'VEC3', minv, maxv),
        'NORMAL': add_accessor(add_view(nor_data, 34962), 5126, len(nor), 'VEC3'),
        'TEXCOORD_0': add_accessor(add_view(uv_data, 34962), 5126, len(uv), 'VEC2'),
    }
    idx_acc = add_accessor(add_view(idx_data, 34963), 5125, len(idx), 'SCALAR')
    gltf_meshes.append({'name': name, 'primitives': [{'attributes': attrs, 'indices': idx_acc, 'material': material}]})
    nodes.append({'name': name, 'mesh': len(gltf_meshes) - 1})

images = []
for tex in (fabric_texture(), wood_texture()):
    view = add_view(tex)
    images.append({'bufferView': view, 'mimeType': 'image/png'})

gltf = {
    'asset': {'version': '2.0', 'generator': 'generate-chair-model.py, procedural, no client asset'},
    'scene': 0,
    'scenes': [{'nodes': list(range(len(nodes)))}],
    'nodes': nodes,
    'meshes': gltf_meshes,
    'materials': [
        {'name': 'fabric', 'pbrMetallicRoughness': {'baseColorFactor': [0.16, 0.35, 0.24, 1], 'baseColorTexture': {'index': 0}, 'roughnessFactor': 0.92, 'metallicFactor': 0}},
        {'name': 'wood', 'pbrMetallicRoughness': {'baseColorFactor': [0.42, 0.28, 0.17, 1], 'baseColorTexture': {'index': 1}, 'roughnessFactor': 0.55, 'metallicFactor': 0}},
    ],
    'textures': [{'source': 0}, {'source': 1}],
    'images': images,
    'accessors': accessors,
    'bufferViews': buffer_views,
    'buffers': [{'byteLength': sum(len(c) for c in bin_chunks)}],
}
json_data = json.dumps(gltf).encode()
json_data += b' ' * ((4 - len(json_data) % 4) % 4)
bin_data = b''.join(bin_chunks)
bin_data += b'\x00' * ((4 - len(bin_data) % 4) % 4)
total = 12 + 8 + len(json_data) + 8 + len(bin_data)
out = struct.pack('<III', 0x46546C67, 2, total)
out += struct.pack('<II', len(json_data), 0x4E4F534A) + json_data
out += struct.pack('<II', len(bin_data), 0x004E4942) + bin_data
import os, sys
path = sys.argv[1] if len(sys.argv) > 1 else 'public/three-demo/chair.glb'
os.makedirs(os.path.dirname(path), exist_ok=True)
open(path, 'wb').write(out)
print(f'{path}: {len(out)} bytes, {total_tris} triangles, {len(meshes)} meshes')
