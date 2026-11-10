"""
알고 마시자: 컵 모델 생성 (Blender 헤드리스).
실행: blender -b -P tools/blender/build_cups.py
출력: web/public/models/cup-ice.glb, cup-hot.glb

좌표: Blender는 Z가 위(내보낼 때 Y-up으로 바뀜). 단위는 three.js 씬과 같다.
음료(액체)·휘핑·소스는 코드(three.js)가 음료마다 바꿔 그리므로 여기에는 넣지 않는다.
이름 규칙: Glass* = 유리(투명 재질은 코드에서 입힘), Ice_n = 얼음, Straw = 빨대, Handle = 손잡이.
"""
import math
import os
import random

import bpy
import bmesh
from mathutils import Vector

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "web", "public", "models"))
os.makedirs(OUT, exist_ok=True)
SEG = 96


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, color, rough=0.4, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    return m


def arc(cx, cy, r, a0, a1, n=10):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def lathe(name, profile, seg=SEG, smooth=True):
    """(반지름, 높이) 점 목록을 축 둘레로 돌려 만든다."""
    bm = bmesh.new()
    rings = []
    for (r, y) in profile:
        ring = []
        for k in range(seg):
            a = 2 * math.pi * k / seg
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), y)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        for k in range(seg):
            k2 = (k + 1) % seg
            try:
                bm.faces.new((rings[i][k], rings[i][k2], rings[i + 1][k2], rings[i + 1][k]))
            except ValueError:
                pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    return ob


def tube(name, pts, radius, seg=20, taper=None):
    """점들을 잇는 관 (빨대·손잡이)."""
    bm = bmesh.new()
    rings = []
    n = len(pts)
    from mathutils import Vector

    up = Vector((0, 0, 1))
    for i, p in enumerate(pts):
        p = Vector(p)
        t = (Vector(pts[min(i + 1, n - 1)]) - Vector(pts[max(i - 1, 0)])).normalized()
        side = t.cross(up)
        if side.length < 1e-4:
            side = t.cross(Vector((1, 0, 0)))
        side.normalize()
        nrm = side.cross(t).normalized()
        r = radius * (taper(i / (n - 1)) if taper else 1)
        ring = []
        for k in range(seg):
            a = 2 * math.pi * k / seg
            ring.append(bm.verts.new(p + side * (r * math.cos(a)) + nrm * (r * math.sin(a))))
        rings.append(ring)
    for i in range(n - 1):
        for k in range(seg):
            k2 = (k + 1) % seg
            bm.faces.new((rings[i][k], rings[i][k2], rings[i + 1][k2], rings[i + 1][k]))
    for ring in (rings[0], rings[-1]):
        bm.faces.new(ring)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def ice_cube(name, loc, rot, size=0.34, seed=0):
    random.seed(seed)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=size)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=size * 0.2, segments=3, affect="EDGES")
    for v in bm.verts:  # 얼음답게 모서리를 살짝 일그러뜨린다
        v.co += Vector((random.uniform(-1, 1) * size * 0.035, random.uniform(-1, 1) * size * 0.035, random.uniform(-1, 1) * size * 0.035))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    ob.location = loc
    ob.rotation_euler = rot
    bpy.context.scene.collection.objects.link(ob)
    return ob


def export(path):
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_yup=True, export_apply=True, export_cameras=False, export_lights=False)
    print("saved", path, os.path.getsize(path))


# ---------------------------------------------------------------- 아이스: 두툼한 유리잔 + 빨대 + 얼음
def build_ice():
    reset()
    H = 2.2
    rb_out, rt_out = 0.64, 0.78  # 바깥 반지름(아래·위)
    rb_in, rt_in = 0.55, 0.71  # 안쪽 반지름
    floor = 0.18  # 두툼한 바닥
    # 바깥 아랫모서리 둥글게 → 바깥벽 → 림(반원) → 안쪽벽 → 안쪽 바닥
    prof = [(0.0, 0.0)]
    prof += arc(rb_out - 0.1, 0.1, 0.1, -90, 0, 6)
    prof += [(rt_out, H - 0.03)]
    prof += arc((rt_out + rt_in) / 2, H - 0.03, (rt_out - rt_in) / 2, 0, 180, 10)
    prof += [(rb_in, floor + 0.06)]
    prof += arc(rb_in - 0.06, floor + 0.06, 0.06, 0, -90, 5)
    prof += [(0.0, floor)]
    glass = lathe("Glass", prof)
    glass.data.materials.append(material("GlassMat", (0.9, 0.96, 1.0), 0.05))

    # 빨대: 살짝 기울고 위쪽이 꺾인 빨대 (림 위로 1만큼 솟는다)
    pts = []
    for i in range(0, 25):
        t = i / 24
        pts.append((0.28 + 0.5 * t, 0.12 - 0.02 * t, 0.3 + 2.55 * t))
    top = pts[-1]
    for j in range(1, 6):
        pts.append((top[0] + 0.05 * j, top[1], top[2] + 0.05 * j))
    straw = tube("Straw", pts, 0.055)
    straw.data.materials.append(material("StrawMat", (0.12, 0.43, 0.41), 0.45))

    offsets = [(-0.22, -0.1, 0.0), (0.2, 0.18, 0.0), (0.08, -0.3, 0.0)]  # (x, -z_three, 높이)
    for i, (x, y, z) in enumerate(offsets):
        c = ice_cube(f"Ice_{i}", (x, y, z), (0.3 * i, 0.7 * i, 0.2), seed=i + 3)
        c.data.materials.append(material("IceMat", (0.93, 0.97, 1.0), 0.08))
    export(os.path.join(OUT, "cup-ice.glb"))


# ---------------------------------------------------------------- 핫: 유리 머그(손잡이) — 안의 음료가 보이게 투명
def build_hot():
    reset()
    H = 2.0
    rb_out, rt_out = 0.78, 0.84
    rb_in, rt_in = 0.66, 0.74
    floor = 0.12
    prof = [(0.0, 0.0)]
    prof += arc(rb_out - 0.09, 0.09, 0.09, -90, 0, 6)
    prof += [(rt_out, H - 0.035)]
    prof += arc((rt_out + rt_in) / 2, H - 0.035, (rt_out - rt_in) / 2, 0, 180, 10)
    prof += [(rb_in, floor + 0.05)]
    prof += arc(rb_in - 0.05, floor + 0.05, 0.05, 0, -90, 5)
    prof += [(0.0, floor)]
    glass = lathe("Glass", prof)
    glass.data.materials.append(material("GlassMat", (0.92, 0.96, 1.0), 0.05))

    # 손잡이: 오른쪽(+x)으로 튀어나온 C자
    pts = []
    for i in range(0, 25):
        a = math.radians(-70 + 140 * i / 24)
        x = 0.80 + 0.46 * math.cos(a) * 0.9 - 0.0
        z = 1.05 + 0.60 * math.sin(a)
        pts.append((x, 0.0, z))
    handle = tube("GlassHandle", pts, 0.075, seg=18, taper=lambda t: 0.9 + 0.1 * math.sin(t * math.pi))
    handle.data.materials.append(material("GlassMat", (0.92, 0.96, 1.0), 0.05))
    export(os.path.join(OUT, "cup-hot.glb"))


build_ice()
build_hot()
