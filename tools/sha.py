"""Generate the SHA 02045 rigid parts. See docs/sha for sources and assumptions.
Run with Python 3.12, manifold3d 4.0 and numpy 2.5. No Python needed at runtime.
Coordinates in mm: X towards air inlet, Y up, Z towards the fuel fitting.
"""
import json
import struct
from math import sin, cos, radians
from pathlib import Path
import numpy as np
from manifold3d import Manifold as M, CrossSection as C, OpType

def at(obj, x=0, y=0, z=0):
    return obj.translate((x, y, z))

def box(x, y, z, w, h, d):
    return at(M.cube((w, h, d), True), x, y, z)

def axis(obj, a):
    return obj.rotate({'x': (0,90,0), 'y': (-90,0,0), 'z': (0,0,0)}[a])

def cyl(x, y, z, r, length, a='y', n=56, top=-1):
    return at(axis(M.cylinder(length, r, top, n, True), a), x, y, z)

def profile(points, a='y', n=72):
    return axis(M.revolve(C(points), n), a)

def union(*objs):
    return M.batch_boolean(objs, OpType.Add)

def round_rect(x,z,w,d,r):
    return C.square((w-2*r,d-2*r),True).offset(r, quality=32).translate((x,z))

def circle(x,z,r):
    return C.circle(r,72).translate((x,z))

def slab(shape, low, high):
    return at(shape.extrude(high-low).rotate((90,0,0)), y=high)

def screw(length, shaft, radius, head, slot=1.1, tip=0):
    # Local +Z points towards the head. Z=0 is the underside of the head.
    p = [(0,-length),(shaft*.7,-length+tip),(shaft,-length+tip+.35),
         (shaft,0),(radius-.28,0),(radius,.28),(radius,head-.35),
         (radius-.35,head),(0,head)]
    return profile(p,'z',40) - box(0,0,head,2*radius+1,slot,head*.95).rotate((0,0,-28))

def nut(r, bore, depth):
    base = cyl(0,0,0,r,depth,'z',6)
    return (base ^ profile([(0,-depth/2),(r*.85,-depth/2),(r,-depth/2+.5),
           (r,depth/2-.5),(r*.85,depth/2),(0,depth/2)],'z',36)) - cyl(0,0,0,bore,depth+1,'z')

items = {}
def part(key, solid, material='steel', section=False):
    assert not solid.is_empty(), key
    items.setdefault(key,[]).append((solid,material,section))

# Intake bell, split clamp with two lugs, slide tower and flange for the bowl.
rim = profile([(8,11),(18,13.4),(26.2,15),(28.7,15.7),(29.5,16.6),
               (29.5,27),(29.2,27.3),(28.2,27.3),(28.2,17.7),(27.5,17),
               (9,17),(8,16)],'x',112)
bell = profile([(7.2,-30),(12.3,-30),(12.8,-29.5),(12.8,-16),
                (11.8,-15),(11.8,16),(15,19),(15,21),(7.2,21)],'x')
foot = (circle(-2,0,19.5) + round_rect(-2,11,23,23,2)).hull()
bowl_lugs = [(-20.4,-14.5),(13.5,19)]
for x,z in bowl_lugs:
    foot += circle(x,z,4.4)
foot = foot.offset(.8).offset(-.8)
top = round_rect(-7,0,16,24,3) + circle(-4,0,10)
for z in (-14,14):
    top += circle(-8,z,4.6)
top = top.offset(1).offset(-1)
body = union(at(rim,4), bell, slab(foot,-14,-9.6),*[cyl(x,-10.7,z,4.4,6.6) for x,z in bowl_lugs], cyl(-2,-9.6,0,18.9,6,top=15.5),
             slab(top,-11,27), round_rect(-23,0,12,21,2).extrude(14).rotate((90,0,0)).translate((0,21,0)),
             cyl(-23,15.7,0,6,21,'z'), cyl(-2,9,13,14,12,'z'),
             cyl(-2,9,15,14,7,'z'), cyl(-10,6,-17,4.4,11,'z'),
             cyl(-10,6,-22,4.6,2,'z'), cyl(19,26,10,4.7,10),
             cyl(19,18,10,4.7,16), cyl(-2,-20,0,4.7,15),
             cyl(-2,-14,11.8,3.8,6.6), box(2,-8,-16,11,6,4))
for sign in [-1,1]:
    body += cyl(20,0,sign*28.5,3,5,'z')
    body -= cyl(20,0,sign*30,1.08,7,'z',32)
    body += cyl(-2,-17,16,3,2.1,'x').translate((sign*6.8,0,0))
    body += box(-2+sign*6.8,-16,16,2.1,7,5)
    body += cyl(-2+sign*6.8,-19.5,16,2.5,2.1,'x')
# Machined openings, vents and bosses. Keep the two exits concentric.
body -= union(cyl(-6,0,0,7.5,55,'x',96),cyl(-23,0,0,10.5,14,'x',96),
              cyl(19.7,0,0,7.5,3,'x',96,9.2), box(-23,16,0,16,16,1.3),
              cyl(-23,15.7,0,3.1,32,'z'), cyl(-10,6,-16,2.05,18,'z'),
              box(-10,10.5,0,5.2,37,19), slab(round_rect(-5,0,14.4,17,3),9,29),
              cyl(-2,9,20,12.65,7,'z'), cyl(-2,9,15.5,2.55,9,'z'),
              cyl(-2,2,14.4,1.1,19), cyl(-2,-5.7,13.2,1.05,3,'z'), cyl(-2,11,15,1.3,4,'z'), cyl(-2,-12,11.8,2.12,14),
              cyl(-2,-5.7,11.8,1,6), cyl(-2,-19.5,16,1.04,18,'x'),
              cyl(-2,-23.9,0,2.51,7.3), cyl(-2,-14,0,1.55,16),
              cyl(19,28,10,3.1,11), cyl(19,20,10,1.5,10),
              cyl(19,12,-2,1.56,6,'x'),
              cyl(9,-10,-14,1.5,15,'z'))
for x,z in bowl_lugs:
    body -= cyl(x,-10,z,2.05,10)
for z in [-14,14]:
    body -= cyl(-8,23,z,1.85,10)
part('body',body - box(-9,18,0,7,24,10.5) - cyl(-2,22,21.5,3.4,14) - box(9,-24,0,20,20,50) - cyl(25.5,0,0,28.17,9,'x',112),'cast',True)
# Fixed nozzle, not a removable needle jet.
part('body',at(profile([(1,-20.3),(1.54,-20.3),(1.54,-5.2),(1,-5.2)]),-2),'brass',True)
sleeve = profile([(9.8,-30),(10.5,-30),(10.5,-16),(7.5,-16),(7.5,-17.4),
                  (9.5,-17.4),(9.5,-29.7)],'x',96)
part('sleeve',sleeve,'nylon',True)
part('clamp',at(screw(30,2.65,5,3.9).rotate((0,180,0)),-23,15.7,-10.5))
part('clampNut',at(nut(5.75,3,4.7),-23,15.7,12.85))
part('idle', at(screw(26,1.72,3.65,3.5,.9,3.2).rotate((0,180,0)),-10,6,-35.22))
# Lid and spring seat, with the two cover screws modelled separately.
lid = union(slab(top.offset(.45),27.45,30.5),cyl(-4,30.6,0,8.5,2.8,top=7.6),
            cyl(-5,34,0,6.1,8),cyl(-8,31,14,4.4,4),
            cyl(-8,31,-14,4.4,4),cyl(-9,33,6,3,5))
lid -= union(cyl(-5,35,0,3.05,10)+cyl(-5,38,0,6.12,1.3),cyl(-5,28,0,5.5,5))
gasket = top - round_rect(-6.5,0,15,20,2)
for z,k in [(-14,'coverScrewA'),(14,'coverScrewB')]:
    lid -= cyl(-8,30,z,2,9)
    gasket -= circle(-8,z,2)
    part(k,at(screw(12,1.6,3.35,2.4).rotate((-90,0,0)),-8,33,z))
part('lid',lid - box(-9,28.5,0,7,2.3,10.5),'resin',True)
part('lidSeal',slab(gasket,27,27.45),'paper',True)
slide = box(-10,1.6,0,4.6,18,18.4) + cyl(-8,9.2,0,5,4,'x')
slide -= union(box(-9,12,0,9,9,1.65),cyl(-8,12,0,2,10),
               cyl(-10,9,0,2.2,9,'x'),box(-10,4,-9,6,6,1.8))
part('slide',slide,'graphite')
# Air shutter. Position at rest is applied around the screw in the viewer.
plate = (round_rect(0,0,18.7,18.7,6) + circle(-2,12,3.6)).hull() - circle(-2,12,1.95)
part('choke',at(plate.extrude(.95).rotate((0,-90,0)),22.2),'graphite')
part('chokePivot',at((screw(10,1.34,3.65,2.3)+cyl(0,0,-3.15,1.88,6.3,'z')).rotate((0,90,0)),27.3,12,-2))
# Banjo, flat fuel strainer and sealing washer.
part('fuelMesh',at(profile([(4,16.5),(12.5,16.5),(12.5,17.7),(11.5,17.7),
    (11.5,17.15),(5,17.15),(5,17.7),(4,17.7)],'z'),-2,9),'nylon')
port = at(profile([(2.56,17.7),(12.45,17.7),(12.45,18.8),(11.9,19.6),(10.2,20.8),
    (6.4,22),(6.1,23),(2.56,23),(2.56,20.4),(9,19.5),(9,18.4),(2.56,18.4)],'z'),-2,9)
port += at(profile([(1.6,16),(3.3,16),(3.3,23),(2.5,29.9),(3,29.9),
            (2.6,34),(3,34),(2.5,38.25),(1.6,38.25)]),-2,0,21.5)
port -= cyl(-2,26,21.5,1.58,25) + cyl(-2,15,19.5,1.35,4,'z')
part('banjo',port,'satin')
part('fuelSeal',at(profile([(2.6,23),(4.55,23),(4.55,23.7),(2.6,23.7)],'z'),-2,9),'paper')
part('fuelBolt',at(screw(12,2.17,4.65,3.3),-2,9,23.7))

# Bowl, O-ring groove, ring float with fork for the needle and twin mounting ears.
pot = at(profile([(0,-38),(13.7,-38),(15.5,-37.6),(17.2,-36.6),(18.1,-35.3),
                 (18.6,-33.5),(18.6,-15),(16.65,-15),(16.65,-33),
                 (16.15,-34.7),(14.6,-35.8),(0,-35.8)]),-2)
pot += slab(foot,-17.4,-14)
pot += M.batch_hull([box(-2,-17,16.75,21,5,11.5),box(-2,-26,15,19.5,2,12.5),box(-2,-31,13,16,2,6)])
pot -= slab(circle(-2,0,16.65)+round_rect(-2,13,17,14.7,2),-25,-13)
pot -= cyl(-2,-23.25,0,16.65,19.5)
seal_shape = (circle(-2,0,17.85)+round_rect(-2,15,20.2,13,2)).hull()
groove = seal_shape.offset(.77) - seal_shape.offset(-.77)
part('bowlSeal',slab(seal_shape.offset(.68)-seal_shape.offset(-.68),-15.15,-14),'rubber',True)
for (x,z),key in zip(bowl_lugs,('bowlScrewA','bowlScrewB')):
    pot += cyl(x,-19.95,z,4.4,11.9)
    pot -= cyl(x,-20,z,2.1,14) + cyl(x,-14.9,z,3.65,2)
    bolt = screw(18,1.66,3.55,2.5) + cyl(0,0,-10.9,3.6,.6,'z')
    part(key,at(bolt.rotate((90,0,0)),x,-25.9,z))
part('bowl',pot - slab(groove,-15.15,-13),'resin',True)
fl = at(profile([(8,-34),(13.4,-34),(14.6,-33.4),(15.2,-32.4),
                 (15.2,-28),(15.45,-28),(15.45,-27.35),(15.2,-27.35),
                 (15.2,-22.9),(14.4,-21.6),(13.2,-21.1),(8.2,-21.1),
                 (7.5,-22.2),(7.5,-33)]),-2)
fl += M.batch_hull([cyl(-2,-19.5,16,2.15,9,'x'),box(-2,-24,13,9,3,2)])
fl -= union(cyl(-2,-19.5,16,1.05,10,'x'),cyl(-2,-20,11.8,1.1,7),
            box(-2,-21.1,11.8,6,1.45,5),box(-2,-20,9.2,2.2,4,5))
part('float',fl,'nylon',True)
part('pin',at(profile([(0,-8.25),(.7,-8.25),(1,-7.95),(1,7.95),(.7,8.25),(0,8.25)],'x'),-2,-19.5,16))
needle = union(cyl(-2,-20.9,11.8,1.95,1,'y',3),cyl(-2,-19,11.8,.85,3.3),
               cyl(-2,-12.4,11.8,1.95,10.4,'y',3),cyl(-2,-6.8,11.8,1.27,1.68))
part('needle',needle,'brass')
part('needle',cyl(-2,-5.18,11.8,1.27,1.56,'y',40,0),'red')
jet = profile([(.34,-30.5),(3.25,-30.5),(3.6,-30.15),(3.6,-27.5),(2.14,-27.5),
               (2.14,-22.8),(1.85,-22.5),(.34,-22.5)])
part('jet',at(jet-box(0,-30.5,0,8,2.7,1.25),-2),'brass',True)

# Cable guides bend towards the engine. Keep a continuous bore round the bend.
def elbow(key,x,z,base,r):
    arc = (circle(r,0,2.55)-circle(r,0,1.58)).revolve(96,90)
    arc = at(arc,x-r,base+2,z)
    tube = cyl(x,base-1,z,2.55,6) - cyl(x,base-1,z,1.58,7)
    lip = cyl(x-r-1.5,base+2+r,z,2.55,3,'x') - cyl(x-r-1.5,base+2+r,z,1.58,4,'x')
    part(key,union(arc,tube,lip))
    part(key+'Adjust',at(profile([(1.55,-15),(2.6,-15),(2.6,-8),(3.7,-8),
                      (3.7,-6),(2.45,-6),(2.45,-3),(1.55,-3)],'x'),x-r,base+2+r,z))
    part(key+'Boot',at(profile([(2,-29),(4,-29),(4.45,-28),(4.45,-26.6),
          (4,-26.4),(4.3,-24),(5.5,-22),(5.5,-5),(6,-4.8),(6,-3.3),
          (5.4,-3),(3.8,-3),(3.8,-17),(2.1,-19)],'x'),x-r,base+2+r,z),'rubber')
elbow('throttle',-5,0,38,14)
elbow('starter',19,10,34,10)
part('lock',at(nut(5.2,3,3).rotate((-90,0,0)),19,32.5,10)-cyl(19,34,10,5.3,1.2))

# Lip, pressed steel cartridge and slotted dome. Wire grids, springs and retainer
# are rendered as tubes so their pitch and ends remain editable in Three.js.
part('filterSeal',at((circle(27.4,0,.7)).revolve(112).rotate((0,90,0)),22.1),'paper',True)
cartridge = profile([(25.5,18.8),(27.1,18.8),(28,19.65),(28,26.8),
            (27.5,28),(26.3,29),(24.5,29.8),(22,29.8),(21.6,29.4),
            (21.6,29.05),(26,28.25),(27.1,26.6),(27.1,19.8),(25.5,19.65)],'x',112)
part('screen',at(cartridge,4),'satin',True)
cap = profile([(29.6,23.5),(30.8,23.5),(31.1,24),(31.1,31.4),(30.7,34),
        (29.5,36.4),(27.7,37.7),(24,38.8),(17,39.6),(13,39.85),(11,39),
        (9,38.7),(7,40.5),(0,40.5),(0,38.8),(6,38.8),(9,37),(13,38.1),
        (23.5,37.15),(27.5,35.9),(29,34),(29.6,31)],'x',128)
for angle in range(-46,47,12):
    cap -= box(32.3,-30,0,7,9,5.1).rotate((angle,0,0))
part('cap',at(cap,4),'black',True)

# Check hard part collisions at the assembly position, including the two
# shutter positions and the ends of the slide travel. Wires are procedural.
from itertools import combinations
def poses(key,solid):
    if key=='choke':
        for angle in [0,37,74]:
            yield at(at(solid,0,-12,2).rotate((angle,0,0)),0,12,-2)
    elif key=='slide':
        for lift in [0,7.5,15]:
            yield at(solid,0,lift)
    else:
        yield solid

for a,b in combinations(items,2):
    for one,_,_ in items[a]:
        for two,_,_ in items[b]:
            for first in poses(a,one):
                for second in poses(b,two):
                    overlap=(first ^ second).volume()
                    assert overlap<.001, (a,b,overlap)

# Export indexed millimetre geometry as a standard binary glTF in metres. Cut
# faces are actual triangles, so the section is closed when viewed obliquely.
doc = dict(asset=dict(version="2.0",generator="MécaLab · SHA 02045"), scene=0,
           scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[])
data = bytearray()

def accessor(values, kind, component, target):
    while len(data)%4:
        data.append(0)
    doc['bufferViews'].append(dict(buffer=0,byteLength=values.nbytes,byteOffset=len(data),target=target))
    data.extend(values.tobytes())
    desc = dict(bufferView=len(doc['bufferViews'])-1,componentType=component,count=len(values),type=kind)
    if kind=='VEC3':
        desc.update(min=values.min(axis=0).tolist(),max=values.max(axis=0).tolist())
    doc['accessors'].append(desc)
    return len(doc['accessors'])-1

def export(key,solid,mat,mode):
    mesh = solid.calculate_normals(39).to_mesh()
    pts = mesh.vert_properties[:,:3].copy()
    norm = mesh.vert_properties[:,3:].copy()
    pos = accessor(pts*.001,'VEC3',5126,34962)
    normals = accessor(norm,'VEC3',5126,34962)
    tris = mesh.tri_verts
    faces = np.all(abs(pts[tris,2])<1e-5,axis=1) if mode=='cut' else np.zeros(len(tris),dtype=bool)
    for indices,material in [(tris[~faces],mat),(tris[faces],'section')]:
        if not len(indices):
            continue
        assert len(pts)<65536
        idx = accessor(indices.astype('<u2').ravel(),'SCALAR',5123,34963)
        primitive = dict(attributes=dict(POSITION=pos,NORMAL=normals), indices=idx)
        doc['scenes'][0]['nodes'].append(len(doc['nodes']))
        doc['nodes'].append(dict(mesh=len(doc['meshes']),name=key+'_'+material+'_'+mode,
                                 extras=dict(key=key,finish=material,variant=mode)))
        doc['meshes'].append(dict(primitives=[primitive]))

for key,components in items.items():
    for solid,material,section in components:
        export(key,solid,material,'full' if section else 'both')
        if section:
            export(key,solid.trim_by_plane((0,0,-1),0),material,'cut')
while len(data)%4:
    data.append(0)
doc['buffers']=[dict(byteLength=len(data))]
meta=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode()
meta += b' '*((-len(meta))%4)
target = Path(__file__).resolve().parents[1]/'public/models/sha-02045.glb'
target.write_bytes(
                   struct.pack('<4sIII4s',b'glTF',2,len(meta)+len(data)+28,len(meta),b'JSON')
                   +meta+struct.pack('<I4s',len(data),b'BIN\0')+data)
print(target, len(items),'rigid parts',target.stat().st_size,'bytes')
