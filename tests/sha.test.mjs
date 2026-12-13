import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { Box2, Vector2, Vector3 } from 'three'
import { parseModel } from '../app/simulation/sha/model.js'
import { partIds, thumbnail } from '../app/simulation/sha/catalog.ts'
const buffer = await readFile('public/models/sha-02045.glb')
const model = await parseModel(
  buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength),
)
const { pieces, position, bounds } = model

test('Les 38 pièces du SHA ont une géométrie, une miniature et un repère', async () => {
  assert.deepEqual(Object.keys(pieces).sort(), [...partIds].sort())
  for (const key of partIds) {
    assert.ok(!bounds[key].isEmpty())
    assert.ok((await stat('public' + thumbnail(key))).size > 100)
  }
  assert.ok((await stat('public/images/sha/eclate-02045.pdf')).size > 100000)
})
test('Les cotes publiées sont respectées en mm et les deux commandes sont indépendantes', () => {
  position(0, 0, false)
  const close = (a, b) => assert.ok(Math.abs(a - b) < 0.01, a + ' ≠ ' + b)
  const size = (key) => bounds[key].getSize(new Vector3())
  close(size('pin').x, 16.5)
  close(size('sleeve').x, 14)
  close(size('sleeve').z, 21)
  close(size('jet').y, 8)
  close(size('screen').z, 56)
  close(size('screen').x, 11)
  close(size('bowlScrewA').y, 20.5)
  close(size('fuelMesh').x, 25)
  const pivot = new Vector3(22, 12, -2)
  const rest = pivot.clone().applyMatrix4(pieces.choke.matrixWorld)
  const length = pieces.slideSpring.children[0].scale.y
  position(0, 1, true)
  close(pieces.slide.position.y, 15)
  assert.ok(pieces.slideSpring.children[0].scale.y < length)
  close(rest.distanceTo(pivot.clone().applyMatrix4(pieces.choke.matrixWorld)), 0)
  assert.equal(pieces.choke.rotation.x, 0)
})
test('Les projections des 38 pièces restent disjointes au cadrage initial de l’éclaté', () => {
  position(1, 0, false)
  const right = new Vector3(1, 0, 0.82).normalize()
  const up = new Vector3(-0.82, 0.56, 1).normalize().cross(right)
  const boxes = new Map()
  const a = new Vector3(),
    p = new Vector2()
  for (const [key, piece] of Object.entries(pieces)) {
    const box = new Box2()
    piece.traverse((o) => {
      if (!o.isMesh || o.userData.variant === 'cut') return
      const attr = o.geometry.attributes.position
      for (let i = 0; i < attr.count; i++) {
        a.fromBufferAttribute(attr, i).applyMatrix4(o.matrixWorld)
        box.expandByPoint(p.set(a.dot(right), a.dot(up)))
      }
    })
    for (const [other, b] of boxes) assert.ok(!b.intersectsBox(box), key + ' / ' + other)
    boxes.set(key, box)
  }
  position(0, 0, false)
  for (const key of partIds) if (key !== 'choke') assert.equal(pieces[key].position.length(), 0)
})
