# 대표 음료 사전 렌더 (Cycles, 투명 배경 PNG).
# 컵 형태·카메라·조명은 모든 음료가 공유하고, 음료마다 내용물(층·얼음·크림·토핑)만 다르다.
#
# 공통 제작 지침 (V2, 2026-11-10부터 새로 만드는 에셋에 적용. 딸기라떼·각설탕은 처음 설정(V1) 그대로 둔다)
# - 그림자: 주광을 더 위에서 비추고 환경광을 올려, 그림자가 컵 밑에 좁고 옅게 떨어지게 한다.
#   라이트 모드에서 넓은 회색 얼룩으로 보이면 안 된다. 다크 모드의 "바닥에 놓인 느낌"은 화면(CSS)의 바닥 빛으로 보완한다.
# - 얼음: 속은 투명하게(투과 1, 거칠기 0에 가깝게), 모서리는 좁게 깎아 반사가 선명하게. 젤리처럼 뿌옇게 만들지 않는다.
# - 색·투명도·층·얼음·토핑이 비슷한 메뉴는 같은 이미지를 공유하고, 색만 다르면 TABLE에서 색만 바꿔 다시 렌더한다.
# - HOT은 투명한 손잡이 머그를 공통으로 쓴다(종이컵 없음, 얼음·빨대 없음). 음료 색·투명도·거품·크림으로 구분한다.
#   ICE는 유리잔(얼음·빨대). 카메라·조명은 HOT·ICE가 같다. 재질과 음료 구성은 같은 함수를 재사용한다.
# - 메뉴와 이미지의 연결은 web/src/lib/drink-assets.ts 한곳에서만 한다.
# 실행: blender -b -P tools/blender/render_drinks.py -- <drink|all|cube> [출력폴더] [샘플수]
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
WHICH = argv[0] if argv else "strawberry-latte"
OUT = argv[1] if len(argv) > 1 else "web/public/drinks"
SAMPLES = int(argv[2]) if len(argv) > 2 else 160

# ---------- 공통 치수 (1 = 10cm) ----------
H = 1.55          # 컵 높이
R0, R1 = 0.33, 0.47  # 바닥/입구 바깥 반지름
WALL = 0.018
BASE = 0.06       # 바닥 두께
FILL = 1.30       # 음료 높이


V2 = False  # 음료별로 render()에서 정한다


def set_cup(kind):
    """ICE: 키 큰 유리잔 / HOT: 낮은 유리 머그"""
    global H, R0, R1, FILL
    if kind == "hot":
        H, R0, R1, FILL = 1.02, 0.40, 0.44, 0.88
    elif kind == "bowl":  # 아이스크림 컵: 낮고 넓은 투명 컵
        H, R0, R1, FILL = 0.72, 0.36, 0.58, 0.24
    else:
        H, R0, R1, FILL = 1.55, 0.33, 0.47, 1.30


def r_out(z):
    return R0 + (R1 - R0) * (z / H)


def r_in(z):
    return r_out(z) - WALL


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.cycles.film_transparent_glass = True
    sc.cycles.max_bounces = 16
    sc.cycles.transmission_bounces = 12
    sc.cycles.glossy_bounces = 8
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 900, 1200
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.view_settings.view_transform = "Standard"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for t in ("OPTIX", "CUDA", "HIP", "ONEAPI"):
            try:
                prefs.compute_device_type = t
                prefs.get_devices()
                if any(d.type == t for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = True
                    sc.cycles.device = "GPU"
                    break
            except Exception:
                pass
    except Exception:
        pass
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.98, 0.965, 0.955, 1)
    bg.inputs[1].default_value = 0.62
    return sc


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def lathe(name, pts, steps=96):
    """XZ 평면의 (r, z) 점들을 Z축으로 돌려 회전체를 만든다."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    vs = [bm.verts.new((r, 0, z)) for r, z in pts]
    es = [bm.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    bmesh.ops.spin(bm, geom=vs + es, cent=(0, 0, 0), axis=(0, 0, 1), angle=math.tau, steps=steps, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    return link(bpy.data.objects.new(name, me))


def mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, m.node_tree.nodes["Principled BSDF"], m.node_tree


def setp(b, **kw):
    for k, v in kw.items():
        b.inputs[k].default_value = v


def glass_mat():
    m, b, _ = mat("glass")
    setp(b, **{"Base Color": (1, 1, 1, 1), "Roughness": 0.035, "IOR": 1.45, "Transmission Weight": 1.0})
    return m


def cup():
    pts = [(0, 0), (R0 - 0.02, 0), (R0, 0.02)]
    pts += [(r_out(z), z) for z in (H * 0.2, H * 0.5, H * 0.78, H - 0.02)]
    pts += [(R1 + 0.006, H), (R1 - WALL * 0.5, H + 0.012), (r_in(H) - 0.004, H)]
    pts += [(r_in(z), z) for z in (H - 0.03, H * 0.78, H * 0.5, H * 0.2, BASE + 0.03)]
    pts += [(r_in(BASE) - 0.03, BASE), (0, BASE)]
    o = lathe("cup", pts)
    o.data.materials.append(glass_mat())
    return o


def liquid_body(z0, z1, name="liquid"):
    """컵 안쪽을 채우는 음료 덩어리. 유리와 살짝 겹치게 해서 사이에 공기층이 보이지 않게 한다."""
    e = 0.004
    pts = [(0, z0), (r_in(z0) + e - 0.03, z0), (r_in(z0 + 0.03) + e, z0 + 0.03)]
    n = 10
    pts += [(r_in(z0 + 0.03 + (z1 - z0 - 0.03) * i / n) + e, z0 + 0.03 + (z1 - z0 - 0.03) * i / n) for i in range(1, n + 1)]
    pts += [(0, z1)]
    return lathe(name, pts)


def ramp_liquid(name, stops, noise=0.12, noise_scale=3.0, rough=0.3, sss=0.5, sss_col=(1, 0.6, 0.6), z0=BASE, z1=FILL, pulp=None):
    """높이에 따라 색이 바뀌는 불투명 음료(우유 섞인 음료의 층). 경계는 노이즈로 흐트러뜨려 마블링처럼."""
    m, b, nt = mat(name)
    N = nt.nodes
    tc = N.new("ShaderNodeTexCoord")
    sep = N.new("ShaderNodeSeparateXYZ")
    nz = N.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = noise_scale
    nz.inputs["Detail"].default_value = 5
    nz.inputs["Distortion"].default_value = 1.6
    madd = N.new("ShaderNodeMath"); madd.operation = "MULTIPLY_ADD"
    madd.inputs[1].default_value = noise
    mr = N.new("ShaderNodeMapRange")
    mr.inputs[1].default_value = z0
    mr.inputs[2].default_value = z1
    cr = N.new("ShaderNodeValToRGB")
    el = cr.color_ramp.elements
    el[0].position, el[0].color = stops[0][0], (*stops[0][1], 1)
    el[1].position, el[1].color = stops[-1][0], (*stops[-1][1], 1)
    for p, c in stops[1:-1]:
        e = el.new(p); e.color = (*c, 1)
    L = nt.links
    L.new(tc.outputs["Object"], sep.inputs[0])
    mp = N.new("ShaderNodeMapping")  # 세로로 늘려 위로 피어오르는 결
    mp.inputs["Scale"].default_value = (1, 1, 0.42)
    L.new(tc.outputs["Object"], mp.inputs["Vector"])
    L.new(mp.outputs[0], nz.inputs["Vector"])
    # z + (noise-0.5)*amp  ≈ noise*amp + (z - amp/2)
    sub = N.new("ShaderNodeMath"); sub.operation = "SUBTRACT"; sub.inputs[1].default_value = noise / 2
    L.new(sep.outputs["Z"], sub.inputs[0])
    L.new(nz.outputs["Fac"], madd.inputs[0])
    L.new(sub.outputs[0], madd.inputs[2])
    L.new(madd.outputs[0], mr.inputs[0])
    L.new(mr.outputs[0], cr.inputs[0])
    if pulp:
        # 과육: 아래쪽에만, 노이즈로 일그러뜨린 보로노이 얼룩 (크고 작은 두 겹)
        pcol, zmax, *rest = pulp
        wk = rest[0] if rest else 1.0
        zone = N.new("ShaderNodeMapRange"); zone.interpolation_type = "SMOOTHSTEP"
        zone.inputs[1].default_value = zmax * 0.45; zone.inputs[2].default_value = zmax
        zone.inputs[3].default_value = 1; zone.inputs[4].default_value = 0
        L.new(mr.outputs[0], zone.inputs[0])
        warp = N.new("ShaderNodeTexNoise"); warp.inputs["Scale"].default_value = 5.0; warp.inputs["Detail"].default_value = 3
        L.new(tc.outputs["Object"], warp.inputs["Vector"])
        acc = None
        for scale, lo, hi, w in ((6.0, 0.2, 0.42, 0.3), (13.0, 0.14, 0.36, 0.3)):
            vadd = N.new("ShaderNodeVectorMath"); vadd.operation = "MULTIPLY_ADD"
            vadd.inputs[1].default_value = (w * wk, w * wk, w * wk)
            L.new(warp.outputs["Color"], vadd.inputs[0])
            L.new(tc.outputs["Object"], vadd.inputs[2])
            vor = N.new("ShaderNodeTexVoronoi"); vor.inputs["Scale"].default_value = scale
            L.new(vadd.outputs[0], vor.inputs["Vector"])
            pm = N.new("ShaderNodeMapRange"); pm.interpolation_type = "SMOOTHSTEP"
            pm.inputs[1].default_value = lo; pm.inputs[2].default_value = hi
            pm.inputs[3].default_value = 1; pm.inputs[4].default_value = 0
            L.new(vor.outputs["Distance"], pm.inputs[0])
            if acc is None:
                acc = pm.outputs[0]
            else:
                mx = N.new("ShaderNodeMath"); mx.operation = "MAXIMUM"
                L.new(acc, mx.inputs[0]); L.new(pm.outputs[0], mx.inputs[1]); acc = mx.outputs[0]
        fac = N.new("ShaderNodeMath"); fac.operation = "MULTIPLY"
        L.new(acc, fac.inputs[0]); L.new(zone.outputs[0], fac.inputs[1])
        mix = N.new("ShaderNodeMix"); mix.data_type = "RGBA"
        L.new(fac.outputs[0], mix.inputs[0])
        L.new(cr.outputs["Color"], mix.inputs[6])
        mix.inputs[7].default_value = (*pcol, 1)
        L.new(mix.outputs[2], b.inputs["Base Color"])
    else:
        L.new(cr.outputs["Color"], b.inputs["Base Color"])
    setp(b, **{"Roughness": rough, "Subsurface Weight": sss, "Subsurface Radius": sss_col, "Subsurface Scale": 0.06})
    return m


def hexrgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x ** 2.2 for x in c)  # sRGB → 선형 근사


def ice_cubes(n, z_lo, z_hi, seed, size=0.2, r_max=0.24, clear=0.9):
    random.seed(seed)
    m, b, _ = mat("ice")
    setp(b, **{"Base Color": (0.96, 0.98, 1, 1), "Roughness": 0.13, "IOR": 1.31, "Transmission Weight": clear})
    if V2:  # 투명한 속 + 선명한 모서리
        setp(b, **{"Base Color": (1, 1, 1, 1), "Roughness": 0.015, "Transmission Weight": 1.0})
    out = []
    for i in range(n):
        bpy.ops.mesh.primitive_cube_add(size=size * random.uniform(0.85, 1.1))
        o = bpy.context.object
        a = random.uniform(0, math.tau)
        r = random.uniform(0.05, r_max)
        o.location = (math.cos(a) * r, math.sin(a) * r, random.uniform(z_lo, z_hi))
        o.rotation_euler = Euler((random.uniform(-0.6, 0.6), random.uniform(-0.6, 0.6), random.uniform(0, 3)))
        bv = o.modifiers.new("b", "BEVEL"); bv.width = size * (0.07 if V2 else 0.16); bv.segments = 3 if V2 else 4
        for p in o.data.polygons:
            p.use_smooth = True
        o.data.materials.append(m)
        out.append(o)
    return out


def straw(color, tilt=0.14, x=0.12):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.034, depth=2.15, vertices=48)
    o = bpy.context.object
    o.rotation_euler = Euler((0.05, tilt, 0))
    o.location = (x + 0.12, 0.06, 1.12)
    for p in o.data.polygons:
        p.use_smooth = True
    m, b, _ = mat("straw")
    setp(b, **{"Base Color": (*hexrgb(color), 1), "Roughness": 0.7, "Specular IOR Level": 0.2})
    o.data.materials.append(m)
    return o


def blobs(n, z_lo, z_hi, color, seed, size=(0.035, 0.075)):
    """유리벽에 붙어 보이는 과육 조각."""
    random.seed(seed)
    m, b, _ = mat("blob")
    setp(b, **{"Base Color": (*hexrgb(color), 1), "Roughness": 0.3, "Subsurface Weight": 0.4, "Subsurface Radius": (1, 0.2, 0.2), "Subsurface Scale": 0.04})
    for i in range(n):
        z = random.uniform(z_lo, z_hi)
        a = random.uniform(0, math.tau)
        s = random.uniform(*size)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=s)
        o = bpy.context.object
        rr = r_in(z) - s * 0.35
        o.location = (math.cos(a) * rr, math.sin(a) * rr, z)
        o.scale = (0.75, random.uniform(1.0, 1.5), random.uniform(0.7, 1.2))  # 벽에 눌린 납작한 조각
        o.rotation_euler = Euler((random.uniform(-0.5, 0.5), 0, a))
        tex = bpy.data.textures.new("chunk", "CLOUDS"); tex.noise_scale = s * 1.6
        dm = o.modifiers.new("d", "DISPLACE"); dm.texture = tex; dm.strength = s * 0.5
        for p in o.data.polygons:
            p.use_smooth = True
        o.data.materials.append(m)


def strawberry(loc, rot, scale=1.0):
    """딸기 한 알: 회전체 몸통 + 씨(범프) + 꼭지."""
    body = lathe("berry", [(0, 0), (0.03, 0.012), (0.072, 0.06), (0.1, 0.13), (0.097, 0.185), (0.066, 0.222), (0, 0.232)], steps=48)
    m, b, nt = mat("berry")
    setp(b, **{"Base Color": (*hexrgb("#d3122c"), 1), "Roughness": 0.22, "Subsurface Weight": 0.25, "Subsurface Radius": (1, 0.15, 0.1), "Subsurface Scale": 0.03, "Coat Weight": 0.4})
    vor = nt.nodes.new("ShaderNodeTexVoronoi"); vor.inputs["Scale"].default_value = 26
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 1.0; bump.invert = True
    seed = nt.nodes.new("ShaderNodeValToRGB")  # 씨: 세포 중심만 연노랑
    seed.color_ramp.elements[0].position, seed.color_ramp.elements[0].color = 0.07, (*hexrgb("#f3d98a"), 1)
    seed.color_ramp.elements[1].position, seed.color_ramp.elements[1].color = 0.13, (*hexrgb("#d3122c"), 1)
    nt.links.new(vor.outputs["Distance"], seed.inputs[0])
    nt.links.new(seed.outputs["Color"], b.inputs["Base Color"])
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
    nt.links.new(vor.outputs["Distance"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    body.data.materials.append(m)
    gm, gb, _ = mat("calyx")
    setp(gb, **{"Base Color": (*hexrgb("#3f8f2e"), 1), "Roughness": 0.5})
    for i in range(7):
        bpy.ops.mesh.primitive_cone_add(radius1=0.034, depth=0.1, vertices=12)
        c = bpy.context.object
        a = i * math.tau / 7
        c.scale = (1, 0.55, 1)
        c.rotation_euler = Euler((0, 1.42, a))
        c.location = (math.cos(a) * 0.045, math.sin(a) * 0.045, 0.238)
        for p in c.data.polygons:
            p.use_smooth = True
        c.data.materials.append(gm)
        c.parent = body
    body.location, body.rotation_euler, body.scale = loc, Euler(rot), (scale,) * 3
    return body


def stage():
    """조명·카메라·그림자 바닥: 모든 음료 공통."""
    sc = bpy.context.scene
    bpy.ops.mesh.primitive_plane_add(size=30)
    floor = bpy.context.object
    floor.is_shadow_catcher = True

    def area(loc, energy, size, col=(1, 1, 1)):
        d = bpy.data.lights.new("l", "AREA")
        d.energy, d.size, d.color = energy, size, col
        o = link(bpy.data.objects.new("l", d))
        o.location = loc
        o.rotation_euler = (Vector((0, 0, 0.8)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        return o

    if V2:
        area((-2.0, -2.2, 6.6), 430, 9.0, (1, 0.985, 0.97))   # 주광: 더 위에서 → 그림자가 컵 밑으로 좁게
        area((4.0, -2.0, 2.2), 130, 8.0, (1, 0.99, 0.98))
        area((0.5, 4.0, 3.2), 80, 7.0)
        if not sc.world.node_tree.nodes["Background"].inputs[1].is_linked:
            sc.world.node_tree.nodes["Background"].inputs[1].default_value = 0.8  # 환경광을 올려 그림자를 옅게
    else:
        area((-3.2, -3.0, 5.0), 400, 9.0, (1, 0.985, 0.97))   # 주광: 왼쪽 위 앞
        area((4.0, -2.0, 2.2), 110, 8.0, (1, 0.99, 0.98))     # 보조광: 오른쪽
        area((0.5, 4.0, 3.2), 80, 7.0)                        # 뒤에서 윤곽
    cam = bpy.data.cameras.new("cam")
    cam.lens = 85
    co = link(bpy.data.objects.new("cam", cam))
    co.location = (0, -6.3, 2.9)
    co.rotation_euler = (Vector((0, 0, 0.92)) - co.location).to_track_quat("-Z", "Y").to_euler()
    sc.camera = co


# ---------- 음료 ----------
def strawberry_latte():
    cup()
    liq = liquid_body(BASE, FILL)
    liq.data.materials.append(ramp_liquid("strawberry-milk", [
        (0.0, hexrgb("#e02a50")), (0.17, hexrgb("#ee5578")), (0.3, hexrgb("#fb8fa9")),
        (0.46, hexrgb("#ffb5c8")), (0.7, hexrgb("#ffcad8")), (1.0, hexrgb("#ffd9e3")),
    ], noise=0.46, noise_scale=2.6, sss=0.2, rough=0.4, pulp=(hexrgb("#c40f33"), 0.4)))
    ice_cubes(6, FILL - 0.03, FILL + 0.08, seed=3, clear=0.85, r_max=0.27)
    straw("#efe9e2")


def clear_liquid(name, color, see=0.4, glow=0.6):
    """비치는 음료(커피·차·에이드). 배경이 투명한 그림이라 부피 흡수로는 색이 나지 않는다.
    표면 색 + 약한 투과(see) + 속으로 번지는 빛(glow)으로 맑은 느낌을 낸다."""
    m, b, nt = mat(name)
    c = hexrgb(color)
    setp(b, **{"Base Color": (*c, 1), "Roughness": 0.03, "IOR": 1.33, "Transmission Weight": see,
               "Subsurface Weight": glow, "Subsurface Radius": (1.0, 0.7, 0.4), "Subsurface Scale": 0.25})
    return m


def dim_world_reflection(k):
    """짙은 음료용: 유리·음료 표면에 비치는 환경광만 낮춘다(조명은 그대로).
    밝은 환경광이 반사되면 짙은 색 위에 회색 막이 낀 것처럼 보인다."""
    nt = bpy.context.scene.world.node_tree
    bg = nt.nodes["Background"]
    lp = nt.nodes.new("ShaderNodeLightPath")
    mr = nt.nodes.new("ShaderNodeMapRange")  # 반사 광선이면 k배
    mr.inputs[3].default_value = 1.0
    mr.inputs[4].default_value = k
    nt.links.new(lp.outputs["Is Glossy Ray"], mr.inputs[0])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = 0.8
    nt.links.new(mr.outputs[0], mul.inputs[0])
    nt.links.new(mul.outputs[0], bg.inputs[1])


def handle():
    """머그 손잡이(유리)."""
    bpy.ops.mesh.primitive_torus_add(major_radius=0.2, minor_radius=0.042, major_segments=48, minor_segments=16)
    o = bpy.context.object
    o.rotation_euler = Euler((math.pi / 2, 0, 0))
    o.scale = (0.9, 1.15, 1)
    o.location = (r_out(H * 0.52) + 0.13, 0, H * 0.52)
    for p in o.data.polygons:
        p.use_smooth = True
    o.data.materials.append(glass_mat())


def stops(*hexes):
    n = len(hexes) - 1
    return [(i / n, hexrgb(h)) for i, h in enumerate(hexes)]


def make(kind, temp, a, b=None):
    """표(TABLE)의 한 줄로 음료를 만든다. kind: milk(불투명 층) / clear(비침)"""
    set_cup(temp)
    cup()
    liq = liquid_body(BASE, FILL)
    if kind == "milk":
        liq.data.materials.append(ramp_liquid("milk", stops(*a), noise=0.3, noise_scale=2.4, sss=0.2, rough=0.4, sss_col=(1, 0.8, 0.6), z0=BASE, z1=FILL))
    elif kind == "dark":
        # 짙은 커피: 배경이 투명한 그림에서는 투과·흡수로 갈색이 나오지 않아(회색으로 뜬다)
        # 불투명하고 매끈한 표면에 아래는 짙게, 위는 살짝 밝은 갈색을 준다
        cm = ramp_liquid("coffee", stops(*a), noise=0.06, noise_scale=1.5, sss=0.0, rough=0.06, z0=BASE, z1=FILL)
        # 넓은 조명이 음료 표면 전체에 비쳐 회색 막이 되므로 음료 자체의 반사는 거의 끈다(유리 반사는 남는다)
        cm.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.06
        liq.data.materials.append(cm)
        dim_world_reflection(0.22)
    else:
        liq.data.materials.append(clear_liquid("clear", a, *(b or (0.4, 0.6))))
    if temp == "ice":
        if kind in ("milk", "dark"):
            ice_cubes(6, FILL - 0.03, FILL + 0.08, seed=3, r_max=0.27)
        else:
            ice_cubes(13, 0.45, FILL + 0.07, seed=5, r_max=0.24, size=0.21)
        straw("#efe9e2")
    else:
        handle()


# 이름: (종류, 온도, 색…). 색만 다른 음료는 여기 한 줄만 더한다.
TABLE = {
    # 우유가 섞인 음료: 아래 → 위 색. ICE는 아래 우유·위 커피, HOT은 맨 위가 우유 거품
    "latte-ice": ("milk", "ice", ("#f3e8d6", "#ecdcc3", "#dcbf98", "#c39a6d", "#a97c50")),
    "latte-hot": ("milk", "hot", ("#c89e72", "#c9a077", "#cfa880", "#e6cfae", "#f3e6d0")),
    "choco-latte-ice": ("milk", "ice", ("#8d6248", "#84593f", "#744a33", "#623c28")),
    "choco-latte-hot": ("milk", "hot", ("#6e4630", "#724a33", "#7d543b", "#a98466")),
    "matcha-latte-ice": ("milk", "ice", ("#e4ecc9", "#cfdfa6", "#a9c676", "#86aa52")),
    "matcha-latte-hot": ("milk", "hot", ("#8fae5e", "#96b466", "#a5c078", "#cfdfae")),
    "milk-tea-ice": ("milk", "ice", ("#e3c9a4", "#d9b98f", "#cda77a", "#c0976a")),
    "milk-tea-hot": ("milk", "hot", ("#c79f72", "#caa379", "#d0ab83", "#e2c8a6")),
    "grain-latte-ice": ("milk", "ice", ("#ecdcb8", "#e5d1a8", "#dcc496", "#d0b684")),
    "grain-latte-hot": ("milk", "hot", ("#d6bd8e", "#d9c194", "#dfc99f", "#eedcbc")),
    # 비치는 음료: 색, (투과, 속빛)
    "americano-ice": ("dark", "ice", ("#3a1a08", "#4a220b", "#5e2c0e", "#74380f")),
    "americano-hot": ("dark", "hot", ("#3a1a08", "#4a220b", "#5e2c0e", "#74380f")),
    "tea-ice": ("clear", "ice", "#e0902c", (0.5, 0.7)),
    "tea-hot": ("clear", "hot", "#e0902c", (0.45, 0.7)),
    "tea-red-ice": ("clear", "ice", "#b3262e", (0.4, 0.6)),
    "tea-red-hot": ("clear", "hot", "#b3262e", (0.35, 0.6)),
    "tea-green-ice": ("clear", "ice", "#c9d86a", (0.55, 0.7)),
    "tea-green-hot": ("clear", "hot", "#c9d86a", (0.5, 0.7)),
    "ade-red": ("clear", "ice", "#f2553a", (0.45, 0.7)),
    "ade-yellow": ("clear", "ice", "#f7d23e", (0.5, 0.7)),
    "ade-green": ("clear", "ice", "#a9d34b", (0.5, 0.7)),
    "ade-blue": ("clear", "ice", "#3f9be8", (0.45, 0.7)),
}


# ---------- 블렌디드(스무디·프라페)·크림층 음료 ----------
def soft_mat(name, color, rough=0.6, sss=0.35, grain=0.0):
    m, b, nt = mat(name)
    setp(b, **{"Base Color": (*hexrgb(color), 1), "Roughness": rough, "Subsurface Weight": sss,
               "Subsurface Radius": (1, 0.8, 0.7), "Subsurface Scale": 0.05})
    if grain:
        nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 60; nz.inputs["Detail"].default_value = 5
        bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = grain
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
        nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def dome_profile(height=0.3):
    z0 = H - 0.012
    r = r_in(z0) + 0.003
    return [(0, z0 + height), (r * 0.18, z0 + height * 0.95), (r * 0.45, z0 + height * 0.74),
            (r * 0.72, z0 + height * 0.42), (r * 0.93, z0 + height * 0.12), (r, z0 - 0.02), (0, z0 - 0.02)]


def dome(color, height=0.3, lumpy=0.045):
    """컵 위로 봉긋하게 올라온 스무디."""
    o = lathe("dome", dome_profile(height), steps=96)
    sub = o.modifiers.new("s", "SUBSURF"); sub.levels = 2; sub.render_levels = 2
    tex = bpy.data.textures.new("lump", "CLOUDS"); tex.noise_scale = 0.22
    dm = o.modifiers.new("d", "DISPLACE"); dm.texture = tex; dm.strength = lumpy
    o.data.materials.append(soft_mat("dome", color, grain=0.25))
    return o


def whip(drizzle=None, sprinkle=None, seed=1, z0=None, k=1.0, kh=1.0):
    """짜 올린 휘핑크림: 골이 진 덩어리를 돌려 쌓는다. drizzle=소스 색, sprinkle=(색, 개수)"""
    random.seed(seed)
    m, b, nt = mat("whip")
    setp(b, **{"Base Color": (*hexrgb("#fbf7ee"), 1), "Roughness": 0.5, "Subsurface Weight": 0.5,
               "Subsurface Radius": (1, 0.9, 0.8), "Subsurface Scale": 0.06})
    if drizzle:  # 소스: 비스듬한 줄무늬
        tc = nt.nodes.new("ShaderNodeTexCoord")
        wv = nt.nodes.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 1.3; wv.inputs["Distortion"].default_value = 3.0
        wv.bands_direction = "DIAGONAL"
        mr = nt.nodes.new("ShaderNodeMapRange"); mr.interpolation_type = "SMOOTHSTEP"
        mr.inputs[1].default_value = 0.62; mr.inputs[2].default_value = 0.72
        mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
        mix.inputs[6].default_value = (*hexrgb("#fbf7ee"), 1)
        mix.inputs[7].default_value = (*hexrgb(drizzle), 1)
        nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
        nt.links.new(wv.outputs["Fac"], mr.inputs[0])
        nt.links.new(mr.outputs[0], mix.inputs[0])
        nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    z = H - 0.06 if z0 is None else z0
    layers = [(r * k, h * k * kh) for r, h in ((0.40, 0.17), (0.31, 0.16), (0.22, 0.15), (0.135, 0.15), (0.06, 0.13))]
    centers = []
    for i, (r, h) in enumerate(layers):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=24, radius=1)
        o = bpy.context.object
        for v in o.data.vertices:
            th = math.atan2(v.co.y, v.co.x)
            f = 1 + 0.17 * math.cos(7 * th + i * 0.5 + v.co.z * 1.2)
            v.co.x *= f; v.co.y *= f
        o.scale = (r, r, h * 0.8)
        zc = z + h * 0.5
        o.location = (0, 0, zc)
        for pl in o.data.polygons:
            pl.use_smooth = True
        o.data.materials.append(m)
        centers.append((r, h * 0.8, zc))
        z += h * 0.62
    if sprinkle:
        col, n = sprinkle
        sm, sb, _ = mat("sprinkle")
        setp(sb, **{"Base Color": (*hexrgb(col), 1), "Roughness": 0.6})
        for _ in range(n):
            r, hz, zc = random.choice(centers[:4])
            th = random.uniform(0, math.tau); ph = random.uniform(0.25, 1.35)
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.012, 0.024))
            o = bpy.context.object
            o.location = (r * 1.02 * math.cos(th) * math.sin(ph), r * 1.02 * math.sin(th) * math.sin(ph), zc + hz * math.cos(ph))
            o.rotation_euler = Euler((random.uniform(0, 3), random.uniform(0, 3), 0))
            o.data.materials.append(sm)


def cereal(seed=2):
    """퐁크러쉬: 고리 모양 시리얼을 수북이."""
    random.seed(seed)
    prof = dome_profile(0.3)
    lathe("cmound", prof, steps=64).data.materials.append(soft_mat("cmound", "#b98143", rough=0.8, sss=0.1))
    mats = [soft_mat("c%d" % i, c, rough=0.75, sss=0.15) for i, c in enumerate(("#d79a4f", "#c48540", "#e2ad63"))]
    for _ in range(190):
        t = random.uniform(0, 0.93) ** 0.8  # 0=꼭대기, 1=가장자리
        k = t * 5
        i = min(int(k), 4); f = k - i
        r = prof[i][0] + (prof[i + 1][0] - prof[i][0]) * f
        z = prof[i][1] + (prof[i + 1][1] - prof[i][1]) * f
        th = random.uniform(0, math.tau)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.042, minor_radius=0.019, major_segments=20, minor_segments=10)
        o = bpy.context.object
        o.location = (r * math.cos(th), r * math.sin(th), z + random.uniform(0.0, 0.035))
        o.rotation_euler = Euler((random.uniform(-1.2, 1.2), random.uniform(-1.2, 1.2), random.uniform(0, 3)))
        for pl in o.data.polygons:
            pl.use_smooth = True
        o.data.materials.append(random.choice(mats))


def pstops(pairs):
    return [(p, hexrgb(h)) for p, h in pairs]


def make2(spec):
    """BLEND 표의 한 줄로 음료를 만든다."""
    global FILL
    temp = spec.get("temp", "ice")
    set_cup(spec.get("cup", temp))
    top = spec.get("top")
    if top in ("dome", "whip", "cereal"):
        FILL = H - 0.03  # 블렌디드는 컵 끝까지
    if "fill" in spec:
        FILL = spec["fill"]
    cup()
    if top == "soft":  # 컵에 담은 소프트아이스크림 (+ 바닥의 에스프레소)
        if "body" in spec:
            em = ramp_liquid("esp", stops(*spec["body"]), noise=0.05, sss=0.0, rough=0.08, z0=BASE, z1=FILL)
            em.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.06
            dim_world_reflection(0.22)
            liquid_body(BASE, FILL).data.materials.append(em)
        # 컵을 가득 채운 아이스크림 몸통 + 컵 위로 솟은 소용돌이
        z0 = FILL if "body" in spec else BASE
        fill = liquid_body(z0, H * 0.8, "icecream")
        fill.data.materials.append(soft_mat("icecream", "#fbf7ee", rough=0.5, sss=0.5, grain=0.15))
        whip(spec.get("drizzle"), spec.get("sprinkle"), z0=H * 0.66, k=1.12, kh=1.25)
        return
    liq = liquid_body(BASE, FILL)
    body = spec["body"]
    st = pstops(body) if isinstance(body[0], tuple) else stops(*body)
    pulp = spec.get("pulp")
    if pulp:
        pulp = (hexrgb(pulp[0]), *pulp[1:])
    dark = spec.get("dark")
    bm = ramp_liquid("body", st, noise=spec.get("marble", 0.12), noise_scale=spec.get("mscale", 2.6),
                     sss=0.0 if dark else 0.2, rough=0.45, sss_col=(1, 0.8, 0.6), z0=BASE, z1=FILL, pulp=pulp)
    if dark:  # 짙은 색: 넓은 조명·환경광 반사가 회색 막이 되지 않게 (아메리카노와 같은 처리)
        bm.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.06
        dim_world_reflection(0.22)
    liq.data.materials.append(bm)
    if top == "dome":
        dome(spec["topc"])
    elif top == "whip":
        whip(spec.get("drizzle"), spec.get("sprinkle"))
    elif top == "cereal":
        cereal()
    elif top == "scoop":  # 아이스크림 한 스쿱
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.27)
        o = bpy.context.object
        o.location = (-0.03, -0.02, FILL + 0.1)
        o.scale = (1, 1, 0.82)
        tex = bpy.data.textures.new("scoop", "CLOUDS"); tex.noise_scale = 0.12
        dm = o.modifiers.new("d", "DISPLACE"); dm.texture = tex; dm.strength = 0.03
        for pl in o.data.polygons:
            pl.use_smooth = True
        o.data.materials.append(soft_mat("scoop", spec.get("topc", "#fbf3df"), rough=0.55, sss=0.4, grain=0.2))
        straw("#efe9e2")
    elif temp == "ice":
        if spec.get("ice", True):
            ice_cubes(6, FILL - 0.03, FILL + 0.08, seed=3, r_max=0.27)
        straw("#efe9e2")
    if temp == "hot":
        handle()


W = "#fbf7ee"
BLEND = {
    # 스무디(봉긋한 윗면)
    "smoothie-white": dict(body=("#f6f3ea", "#f8f5ee"), top="dome", topc="#fbf8f1"),
    "smoothie-yellow": dict(body=("#f2a81c", "#f6b72a", "#f9c63a"), top="dome", topc="#fbc83c"),
    "smoothie-orange": dict(body=[(0, "#e8621c"), (0.16, "#ee7a2a"), (0.3, "#f7a94a"), (1, "#f9b85a")], marble=0.3, top="dome", topc="#f9b55a"),
    "smoothie-red": dict(body=("#e2485a", "#ea6170", "#ef7482"), marble=0.2, top="dome", topc="#f07a86"),
    "smoothie-purple": dict(body=[(0, "#3a1440"), (0.12, "#7a2a70"), (0.4, "#d77bb8"), (1, "#eaa6d2")], marble=0.75, mscale=3.4,
                            pulp=("#4a1650", 0.75, 1.4), top="dome", topc="#e596c8"),
    "smoothie-green": dict(body=("#8fb04a", "#9cbc56", "#a9c864"), top="dome", topc="#aecb68"),
    "smoothie-brown": dict(dark=True, body=("#6e4630", "#7b513a", "#875c44"), top="dome", topc="#8a5f47"),
    "smoothie-beige": dict(body=("#d9b98c", "#dfc299", "#e6cca6"), top="dome", topc="#e8cfaa"),
    # 프라페(휘핑크림)
    "frappe-choco": dict(dark=True, body=("#4f2f1f", "#5c3826", "#6a422d"), top="whip", drizzle="#3a2014"),
    "frappe-coffee": dict(body=[(0, "#c79a68"), (0.8, "#d3aa7a"), (0.9, "#f1e6d2"), (1, "#f5ecdc")], top="whip", drizzle="#b8742a"),
    "frappe-green": dict(body=("#7d9f3c", "#8bab48", "#97b654"), top="whip"),
    "frappe-mint": dict(body=("#a5dcc0", "#b0e2c8", "#bce8d1"), pulp=("#3a2a22", 1.0, 0.6), top="whip", sprinkle=("#d8344a", 70)),
    "frappe-cookie": dict(body=("#8d8480", "#a39a95", "#b3aba6"), pulp=("#2a2422", 1.0, 0.8), marble=0.3, top="whip", sprinkle=("#2a2422", 110)),
    "frappe-pink": dict(body=[(0, "#c22a48"), (0.14, "#e0607a"), (0.4, "#f6c4cf"), (1, "#fbe6ea")], marble=0.7, mscale=3.0, top="whip", sprinkle=("#2a2422", 80)),
    "frappe-white": dict(body=("#f3ecdf", "#f6f0e5"), top="whip"),
    "frappe-yellow": dict(body=("#f2b02a", "#f6c040"), top="whip"),
    # 퐁크러쉬(시리얼)
    "pong-beige": dict(body=("#c9b29a", "#d2bda6", "#d8c5af"), pulp=("#b07a3c", 0.3, 0.4), top="cereal"),
    "pong-pink": dict(body=("#e9a3ae", "#eeb0ba", "#f1bcc4"), pulp=("#b07a3c", 0.3, 0.4), top="cereal"),
    "pong-brown": dict(dark=True, body=("#8a5a44", "#96654e", "#a07058"), pulp=("#b07a3c", 0.3, 0.4), top="cereal"),
    # 주스(불투명, 얼음)
    "juice-red": dict(body=("#e03a44", "#e64a52", "#ea5a60")),
    "juice-pink": dict(body=("#f08a9a", "#f39aa8", "#f6aab6")),
    "juice-yellow": dict(body=("#f3c21e", "#f6cc30", "#f8d544")),
    "juice-orange": dict(body=("#f08a24", "#f39a34", "#f6a944")),
    "juice-purple": dict(dark=True, body=("#6a2a78", "#7a3888", "#8a4898")),
    "juice-green": dict(body=("#9cc24a", "#a8cc58", "#b4d566")),
    # 크림층이 얹힌 커피
    "cream-latte-ice": dict(body=[(0, "#d9bb94"), (0.6, "#cba77c"), (0.76, "#c39c70"), (0.8, W), (1, W)], marble=0.05, ice=False),
    "cream-latte-hot": dict(temp="hot", body=[(0, "#c79d72"), (0.7, "#cba57c"), (0.76, W), (1, W)], marble=0.05),
    "einspanner-ice": dict(dark=True, body=[(0, "#3a1a08"), (0.7, "#5a2a0e"), (0.75, "#6a340f"), (0.79, W), (1, W)], marble=0.05, ice=False),
    "einspanner-hot": dict(dark=True, temp="hot", body=[(0, "#3a1a08"), (0.66, "#5a2a0e"), (0.72, W), (1, W)], marble=0.05),
    # 펄이 든 밀크티
    "bubble-milk-tea": dict(body=[(0, "#6a3a1c"), (0.14, "#a8743e"), (0.34, "#d3b086"), (1, "#e0c49e")], marble=0.35, pulp=("#24120a", 0.34, 0.0)),
    # 남은 메뉴: 기존 구성에 색만 바꾸거나 크림·펄·스쿱만 더한 것
    "cream-choco-ice": dict(dark=True, body=[(0, "#5a3524"), (0.74, "#6a4230"), (0.78, W), (1, W)], marble=0.05, ice=False),
    "cream-choco-hot": dict(dark=True, temp="hot", body=[(0, "#5a3524"), (0.68, "#6a4230"), (0.74, W), (1, W)], marble=0.05),
    "cream-matcha-ice": dict(body=[(0, "#dfe9c2"), (0.4, "#a9c676"), (0.74, "#86aa52"), (0.78, W), (1, W)], marble=0.1, ice=False),
    "bubble-green": dict(body=[(0, "#5a6a2a"), (0.14, "#8fae5e"), (0.34, "#b9d08a"), (1, "#cfe0a8")], marble=0.35, pulp=("#24120a", 0.34, 0.0)),
    "bubble-pink": dict(body=[(0, "#b8405a"), (0.14, "#e58aa0"), (0.34, "#f6c0cc"), (1, "#fbdbe2")], marble=0.35, pulp=("#24120a", 0.34, 0.0)),
    "scoop-latte-ice": dict(body=[(0, "#f6efe2"), (0.3, "#eeddc2"), (0.6, "#d9b98c"), (0.85, "#b98548"), (1, "#a8733a")], marble=0.6, mscale=2.2, top="whip"),
    "scoop-choco-ice": dict(dark=True, body=("#5a3626", "#63402d", "#6e4a36"), top="whip", drizzle="#3a2014", sprinkle=("#2a1810", 60)),
    "softserve-cup": dict(cup="bowl", top="soft"),
    "affogato": dict(cup="bowl", top="soft", body=("#2a1206", "#4a220b"), drizzle="#4a260e"),
    "smoothie-blue": dict(body=[(0, "#f4f4ee"), (0.24, "#f1f3ee"), (0.3, "#a9dbe3"), (1, "#9ad3de")], marble=0.06, top="dome", topc="#9fd6e0"),
    "espresso-hot": dict(dark=True, temp="hot", fill=0.36, body=[(0, "#2a1206"), (0.72, "#4a220b"), (0.86, "#b9772e"), (1, "#c98a3c")], marble=0.04),
    "cola-ice": dict(dark=True, body=[(0, "#8a1418"), (0.22, "#5a1010"), (0.45, "#2a0c08"), (1, "#24100a")], marble=0.25),
    "juice-white": dict(body=("#efe7d6", "#f2ebdc", "#f5efe2")),
    # 색만 다른 차·라떼
    "mint-latte-ice": dict(body=("#e6f4ea", "#cdebd8", "#aadfc2", "#8fd2b0")),
    "mint-latte-hot": dict(temp="hot", body=("#8fd2b0", "#9ad7b8", "#b4e2ca", "#e2f3e8")),
}


def sugar_cube():
    """각설탕 한 개. 음료와 같은 조명·카메라 각도로 찍어 화면에서 개수만큼 쌓는다."""
    bpy.ops.mesh.primitive_cube_add(size=0.3)
    o = bpy.context.object
    o.location = (0, 0, 0.15)
    o.rotation_euler = Euler((0, 0, 0.95))
    bv = o.modifiers.new("b", "BEVEL"); bv.width = 0.03; bv.segments = 3
    for p in o.data.polygons:
        p.use_smooth = True
    m, b, nt = mat("sugar")
    setp(b, **{"Base Color": (0.86, 0.855, 0.84, 1), "Roughness": 1.0, "Specular IOR Level": 0.0, "Subsurface Weight": 0.3, "Subsurface Radius": (1, 1, 1), "Subsurface Scale": 0.02})
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 140; nz.inputs["Detail"].default_value = 6
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.5
    bump.inputs["Distance"].default_value = 0.02
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    o.data.materials.append(m)


DRINKS = {"strawberry-latte": strawberry_latte, "sugar-cube": sugar_cube}


def render(name):
    global V2
    reset()
    V2 = name in TABLE or name in BLEND
    set_cup("ice")
    if name in BLEND:
        make2(BLEND[name])
    elif name in TABLE:
        make(*TABLE[name])
    else:
        DRINKS[name]()
    stage()
    if name == "sugar-cube":  # 같은 각도에서 가까이
        sc = bpy.context.scene
        sc.render.resolution_x = sc.render.resolution_y = 320
        for ob in sc.objects:  # 쌓아 쓰는 스프라이트라 바닥 그림자는 화면(CSS)에서 준다
            if ob.type == "MESH" and ob.is_shadow_catcher:
                ob.hide_render = True
        t = Vector((0, 0, 0.14))
        sc.camera.location = t + Vector((0, -6.3, 1.98)) * 0.27
        sc.camera.rotation_euler = (t - sc.camera.location).to_track_quat("-Z", "Y").to_euler()
    path = os.path.abspath(os.path.join(OUT, name + ".png"))
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("WROTE", path)


for n in ([*DRINKS, *TABLE, *BLEND] if WHICH == "all" else WHICH.split(",")):
    render(n)
