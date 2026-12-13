// A3 plate. Offsets in CSS pixels from the projected part centres.

const flags = {
  body: [-65, 38],
  sleeve: [-45, 43],
  clamp: [-8, -47],
  clampNut: [-36, 34],
  idle: [-12, -48],
  idleSpring: [4, -49],
  slide: [-71, 4],
  slideSpring: [-63, 8],
  lidSeal: [-75, -8],
  lid: [9, -62],
  coverScrewA: [-5, -51],
  coverScrewB: [22, -44],
  throttle: [-3, -59],
  throttleAdjust: [-13, -51],
  throttleBoot: [-24, -59],
  starter: [22, -53],
  starterAdjust: [-5, -46],
  starterBoot: [-5, -58],
  lock: [48, -12],
  choke: [-28, 44],
  chokeSpring: [-6, 43],
  chokePivot: [53, -1],
  fuelMesh: [-15, 76],
  banjo: [39, -42],
  fuelSeal: [28, -42],
  fuelBolt: [66, 11],
  jet: [-61, -10],
  needle: [36, 32],
  pin: [-48, -15],
  float: [77, -14],
  bowlSeal: [-128, 0],
  bowl: [12, 51],
  bowlScrewA: [-55, 5],
  bowlScrewB: [42, 17],
  filterSeal: [46, 72],
  screen: [74, 96],
  cap: [59, 89],
  clip: [45, -67],
}
export async function sheet(page) {
  const pdfPage = await page.context().newPage()
  const { image, points, parts, groups } = await page.evaluate(async () => window.plate())
  await pdfPage.setViewportSize({ width: 1680, height: 1188 })
  const tags = Object.entries(flags)
    .map(([id, [dx, dy]]) => {
      const { x, y } = points[id]
      const label = parts[id].mark
      const tx = x + dx,
        ty = y + dy
      return `<g stroke="#283844" stroke-width="1.25"><path d="M${x},${y} L${tx},${ty}"/><circle cx="${x}" cy="${y}" r="2.6" fill="white"/><circle cx="${tx}" cy="${ty}" r="15" fill="${label.length === 1 ? '#ffe5cf' : '#ffffff'}"/><text x="${tx}" y="${ty + 4.4}" text-anchor="middle" stroke="none" fill="#192d3d" font-weight="700" font-size="12.4">${label}</text></g>`
    })
    .join('')
  let rows = ''
  for (const [group, name] of Object.entries(groups)) {
    rows += '<h3>' + name + '</h3>'
    for (const [id, p] of Object.entries(parts)) {
      if (p.group !== group) continue
      rows +=
        '<div class="line"><b>' +
        p.mark +
        '</b><span>' +
        p.title +
        '</span><span>' +
        p.code +
        '</span></div>'
    }
  }
  await pdfPage.setContent(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Dell’Orto SHA 15/15 C · Éclaté et nomenclature</title><style>
    @page {size:1680px 1188px;margin:0}*{box-sizing:border-box}
    body{margin:0;padding:40px 46px 24px;color:#192d3d;font:16px Arial,sans-serif}
    header,footer,.line,section{display:flex;align-items:center}
    header{justify-content:space-between;border-bottom:3px solid #192d3d;padding-bottom:18px}
    h1{font-size:42px;letter-spacing:-1.6px;margin:5px 0 0}
    h2,h3{font-size:14px;letter-spacing:1.6px;text-transform:uppercase;margin:0;color:#a74110}
    h3{line-height:27px;background:#eef2f5;color:#2d485c;font-size:12px;padding:0 10px}
    header div:last-child{text-align:right;font-size:18px;line-height:1.5}
    section{height:972px;justify-content:space-between}
    figure{width:1140px;height:930px;margin:0;position:relative}
    img,svg{position:absolute;inset:0;width:1140px;height:930px}
    aside{width:419px}
    .line{height:20.3px;font-size:14px;border-bottom:1px solid #e1e6e9;padding:0 10px}
    .line b{width:49px;color:#a74110}
    .line span:last-child{margin-left:auto;font-variant-numeric:tabular-nums;color:#385264}
    footer{border-top:1.6px solid #192d3d;justify-content:space-between;padding-top:12px;font-size:13px;line-height:1.5}
    a{color:#224c69}
    </style></head>
    <body><header><div><h2>MécaLab &nbsp; / &nbsp; Carburateurs &nbsp; / &nbsp; Peugeot 103 SPX</h2>
      <h1>Dell’Orto SHA 15/15 C</h1></div>
      <div><b>Éclaté et nomenclature &nbsp; · &nbsp; Réf. 02045</b><br>Starter à câble &nbsp; · &nbsp; Venturi Ø 15 mm &nbsp; · &nbsp; Pipe Ø 19 mm</div></header>
    <section><figure><img src="${image}"><svg viewBox="0 0 1140 930">${tags}</svg></figure><aside>${rows}</aside></section>
    <footer><div><b>Lecture des repères</b> &nbsp; Les chiffres suivent la planche Dell’Orto. Les suffixes distinguent les composants ou exemplaires. A, B et C sont des repères ajoutés.<br>
    Reconstitution pédagogique. Les entraxes, les profils non cotés et l’espacement des pièces sont indicatifs. Les pointillés indiquent les liaisons.</div>
    <div><a href="https://www.dellorto.it/wp-content/uploads/DELLORTO_CATALOGO-16.pdf#page=52">Catalogue Dell’Orto, p. 48</a> &nbsp; · &nbsp; <a href="https://www.dellorto.it/wp-content/uploads/GAMMA_SHA4.pdf">Table SHA4</a></div></footer>
    </body></html>`)
  await pdfPage.evaluate(() => document.images[0].decode())
  await pdfPage.pdf({
    path: 'public/images/sha/eclate-02045.pdf',
    preferCSSPageSize: true,
    printBackground: true,
  })
  await pdfPage.close()
}
