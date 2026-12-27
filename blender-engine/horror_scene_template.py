"""6-Stage PBR Rural Indian Horror Bedroom Scene Template for Blender 4.x / 5.x.

Provides:
- Coherent bridal bedroom geometry (cracked brick walls, dark wooden door + iron latch, bridal bed)
- Procedural PBR brick/wood/quilt materials with bump & wet specular roughness
- Warm flickering amber lantern light vs. cold blue storm moonlight + volumetric world mist
- Smooth cinematic camera dolly + jaw/flicker animation hooks synced to data/timeline.json
"""
import math
import bpy


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_mat(name, base_color, roughness=0.65, metallic=0.0, bump_scale=12.0, bump_strength=0.25):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if bump_strength > 0:
        noise = nt.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = bump_scale
        noise.inputs["Detail"].default_value = 8.0
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = bump_strength
        nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def add_box(name, loc, scale, mat):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    obj.data.materials.append(mat)
    return obj


def build_bridal_room_scene():
    clear_scene()
    scene = bpy.context.scene

    # World: Near-black night sky + subtle volumetric mist (Stage 5)
    world = bpy.data.worlds.new("HorrorNight")
    scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    wnt.nodes.clear()
    bg = wnt.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.008, 0.014, 0.032, 1.0)
    bg.inputs["Strength"].default_value = 0.35
    vol = wnt.nodes.new("ShaderNodeVolumeScatter")
    vol.inputs["Color"].default_value = (0.35, 0.50, 0.85, 1.0)
    vol.inputs["Density"].default_value = 0.018
    vol.inputs["Anisotropy"].default_value = 0.55
    wout = wnt.nodes.new("ShaderNodeOutputWorld")
    wnt.links.new(bg.outputs["Background"], wout.inputs["Surface"])
    wnt.links.new(vol.outputs["Volume"], wout.inputs["Volume"])

    # Stage 2 & 3: PBR Materials
    brick = make_pbr_mat("BrickWall", (0.14, 0.09, 0.07), roughness=0.82, bump_scale=18.0, bump_strength=0.4)
    floor_mat = make_pbr_mat("DampStone", (0.07, 0.06, 0.06), roughness=0.35, bump_scale=10.0, bump_strength=0.2)
    wood = make_pbr_mat("OldWood", (0.11, 0.06, 0.03), roughness=0.45, bump_scale=22.0, bump_strength=0.3)
    quilt = make_pbr_mat("BridalQuilt", (0.35, 0.03, 0.04), roughness=0.78, bump_scale=30.0, bump_strength=0.15)
    iron = make_pbr_mat("IronLatch", (0.15, 0.15, 0.17), roughness=0.32, metallic=0.88, bump_strength=0.1)

    # Stage 1: Coherent Room Geometry (Floor, Walls, Wooden Double-Door, Iron Latch, Bridal Bed)
    add_box("Floor", (0, 0, -0.05), (9.0, 10.0, 0.1), floor_mat)
    add_box("BackWallLeft", (-2.6, 4.5, 2.2), (3.8, 0.3, 4.5), brick)
    add_box("BackWallRight", (2.6, 4.5, 2.2), (3.8, 0.3, 4.5), brick)
    add_box("BackWallTop", (0, 4.5, 3.8), (1.8, 0.3, 1.4), brick)
    add_box("LeftWall", (-4.4, 0, 2.2), (0.3, 10.0, 4.5), brick)
    add_box("RightWall", (4.4, 0, 2.2), (0.3, 10.0, 4.5), brick)

    # Wooden double door slightly ajar (pouring cold blue moonlight)
    door_l = add_box("DoorLeft", (-0.42, 4.45, 1.5), (0.78, 0.1, 3.0), wood)
    door_r = add_box("DoorRight", (0.48, 4.25, 1.5), (0.78, 0.1, 3.0), wood)
    door_r.rotation_euler = (0, 0, -0.28)
    add_box("IronKundi", (-0.05, 4.38, 1.45), (0.28, 0.06, 0.08), iron)

    # Carved Bridal Bed on Left
    add_box("BedFrame", (-2.2, 0.6, 0.35), (2.2, 2.6, 0.45), wood)
    add_box("BedQuilt", (-2.2, 0.6, 0.65), (2.05, 2.45, 0.25), quilt)

    # Stage 4: Warm Amber Lantern vs Cold Blue Moonlight
    bpy.ops.object.light_add(type="POINT", location=(1.8, 2.2, 1.85))
    lantern = bpy.context.active_object
    lantern.name = "WarmLantern"
    lantern.data.color = (1.0, 0.56, 0.22)
    lantern.data.energy = 110.0
    lantern.data.shadow_soft_size = 0.25

    bpy.ops.object.light_add(type="AREA", location=(0.6, 6.2, 2.2), rotation=(math.radians(72), 0, math.radians(170)))
    moon = bpy.context.active_object
    moon.name = "ColdMoonlight"
    moon.data.color = (0.24, 0.48, 1.0)
    moon.data.energy = 260.0
    moon.data.size = 2.0

    # Camera (9:16 vertical cinematic framing)
    bpy.ops.object.camera_add(location=(0.9, -2.6, 1.55), rotation=(math.radians(84), 0, math.radians(12)))
    cam = bpy.context.active_object
    cam.name = "MainCamera"
    cam.data.lens = 38.0
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = 5.5
    cam.data.dof.aperture_fstop = 2.8
    scene.camera = cam


def animate_frame(frame, total_frames, timeline):
    u = (frame - 1) / max(1, total_frames - 1)
    t = frame / 30.0
    # Smooth camera dolly forward toward the rattling wooden door
    cam = bpy.data.objects.get("MainCamera")
    if cam:
        cam.location.x = 0.9 - 0.75 * u + 0.018 * math.sin(t * 2.1)
        cam.location.y = -2.6 + 3.4 * u
        cam.location.z = 1.55 + 0.02 * math.sin(t * 1.7)
    # Flickering amber lantern energy
    lantern = bpy.data.objects.get("WarmLantern")
    if lantern:
        flicker = 1.0 + 0.14 * math.sin(t * 17.3) + 0.08 * math.sin(t * 31.7)
        lantern.data.energy = 110.0 * flicker
