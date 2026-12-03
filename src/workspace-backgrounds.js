import { Bell, Cherry, Flower, Flower2, Grape, Square, Sun } from 'lucide-react'

// Each garden grows where notes rarely cover it: the header's right corner and the sidebar's lower corner.
// Pieces are laid out in garden units, 1.23 pixels from tablet width up. Phones get smaller units so the
// corner piece stays beside the page title.
function gardenUnit(width) {
  return Math.min(1.23, .25 + width / 775)
}

// Dark palettes get stronger fills so warm colors stay clear on deep backgrounds.
const floralInk = {
  light: {
    green: '#667b5b', rose: '#b66484', violet: '#81659d', gold: '#ab7a40', ochre: '#b78b62',
    coral: '#c96f58', red: '#c04f4a', sun: '#cf9a2c', blue: '#5a83bd', lilac: '#9a80c6',
    petal: '#a5967f', cream: '#ffffff', brown: '#7a5638', whiteFill: .9, fill: 1,
  },
  dark: {
    green: '#99bf99', rose: '#edabc4', violet: '#cbb1ed', gold: '#e4be7e', ochre: '#e6c8a2',
    coral: '#f4a892', red: '#f2928b', sun: '#f3d27b', blue: '#a3c4f3', lilac: '#dccbf7',
    petal: '#eee4d2', cream: '#fbf7ee', brown: '#d6b08c', whiteFill: .5, fill: 1.5,
  },
}

function drawLeaf(context, baseX, baseY, tipX, tipY, breadth) {
  const dx = tipX - baseX
  const dy = tipY - baseY
  const length = Math.hypot(dx, dy)
  const crossX = -dy * breadth / length
  const crossY = dx * breadth / length
  const middleX = baseX + dx * .56
  const middleY = baseY + dy * .56
  const opacity = context.globalAlpha
  context.save()
  context.beginPath()
  context.moveTo(baseX, baseY)
  context.quadraticCurveTo(middleX + crossX, middleY + crossY, tipX, tipY)
  context.quadraticCurveTo(middleX - crossX, middleY - crossY, baseX, baseY)
  context.closePath()
  context.globalAlpha = opacity * .15
  context.fill()
  context.globalAlpha = opacity
  context.stroke()
  context.globalAlpha = opacity * .45
  context.beginPath()
  context.moveTo(baseX, baseY)
  context.quadraticCurveTo(middleX + crossX * .12, middleY + crossY * .12, tipX, tipY)
  context.stroke()
  context.restore()
}

function petalRing(context, x, y, radius, { petals, breadth, notch }, ink, angle, fillAlpha) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(radius, radius)
  context.lineWidth = .92 / radius
  context.strokeStyle = context.fillStyle = ink
  const opacity = context.globalAlpha
  for (let index = 0; index < petals; index += 1) {
    context.beginPath()
    context.moveTo(0, -.12)
    context.bezierCurveTo(-breadth * .56, -.38, -breadth, -.8, -breadth * .41, -.97)
    context.quadraticCurveTo(-breadth * .14, -1.09, 0, -1 + notch)
    context.quadraticCurveTo(breadth * .20, -1.07, breadth * .47, -.98)
    context.bezierCurveTo(breadth, -.77, breadth * .48, -.36, 0, -.12)
    context.closePath()
    context.globalAlpha = opacity * fillAlpha
    context.fill()
    context.globalAlpha = opacity
    context.stroke()
    context.rotate(Math.PI * 2 / petals)
  }
  context.restore()
}

function roundFlower(context, x, y, radius, angle, { ink, fill = ink, fillAlpha, width }) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(radius, radius)
  context.lineWidth = .9 / radius
  context.strokeStyle = ink
  context.fillStyle = fill
  const opacity = context.globalAlpha
  for (let index = 0; index < 5; index += 1) {
    context.beginPath()
    context.moveTo(0, -.1)
    context.bezierCurveTo(-width * .7, -.3, -width * 1.05, -.95, 0, -.98)
    context.bezierCurveTo(width * 1.05, -.95, width * .7, -.3, 0, -.1)
    context.globalAlpha = opacity * fillAlpha
    context.fill()
    context.globalAlpha = opacity
    context.stroke()
    context.rotate(Math.PI * 2 / 5)
  }
  context.restore()
}

function flowerEye(context, x, y, radius, ring, ringAlpha, dot) {
  const opacity = context.globalAlpha
  context.fillStyle = ring
  context.globalAlpha = opacity * ringAlpha
  context.beginPath()
  context.arc(x, y, radius, 0, Math.PI * 2)
  context.fill()
  context.fillStyle = dot
  context.globalAlpha = opacity * .85
  context.beginPath()
  context.arc(x, y, radius * .48, 0, Math.PI * 2)
  context.fill()
  context.globalAlpha = opacity
}

// Tulips
function tulipHead(context, x, y, size, angle, ink, fill) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(size, size)
  context.lineWidth = 1.05 / size
  context.strokeStyle = context.fillStyle = ink
  const opacity = context.globalAlpha
  context.beginPath()
  context.moveTo(0, .5)
  context.bezierCurveTo(-.4, .5, -.55, .12, -.46, -.44)
  context.quadraticCurveTo(-.3, -.32, -.2, -.17)
  context.quadraticCurveTo(-.13, -.5, 0, -.64)
  context.quadraticCurveTo(.13, -.5, .2, -.17)
  context.quadraticCurveTo(.3, -.32, .46, -.44)
  context.bezierCurveTo(.55, .12, .4, .5, 0, .5)
  context.closePath()
  context.globalAlpha = opacity * .42 * fill
  context.fill()
  context.globalAlpha = opacity
  context.stroke()
  context.beginPath()
  context.moveTo(-.2, -.17)
  context.quadraticCurveTo(-.25, .3, 0, .5)
  context.quadraticCurveTo(.25, .3, .2, -.17)
  context.quadraticCurveTo(.13, -.5, 0, -.64)
  context.quadraticCurveTo(-.13, -.5, -.2, -.17)
  context.globalAlpha = opacity * .26 * fill
  context.fill()
  context.beginPath()
  context.moveTo(-.2, -.17)
  context.quadraticCurveTo(-.25, .3, 0, .5)
  context.quadraticCurveTo(.25, .3, .2, -.17)
  context.globalAlpha = opacity * .75
  context.stroke()
  context.restore()
}

function tulipGarden(context, x, y, scale, inks, { bend: [bendX, bendY], stems, leaves }) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.25
  for (const [baseX, baseY, headX, headY, size, tilt] of stems) {
    const endX = headX - Math.sin(tilt) * size * .48
    const endY = headY + Math.cos(tilt) * size * .48
    context.beginPath()
    context.moveTo(baseX, baseY)
    context.quadraticCurveTo(baseX + (endX - baseX) * bendX, baseY + (endY - baseY) * bendY, endX, endY)
    context.stroke()
  }
  for (const leaf of leaves) drawLeaf(context, ...leaf)
  for (const [, , headX, headY, size, tilt, ink] of stems) tulipHead(context, headX, headY, size, tilt, inks[ink], inks.fill)
  context.restore()
}

function tulips(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  tulipGarden(context, width, 0, unit, inks, {
    bend: [.8, .25],
    stems: [
      [14, 176, -160, 80, 22, -.42, 'sun'],
      [14, 190, -108, 94, 24, -.26, 'rose'],
      [14, 166, -58, 80, 25, -.1, 'coral'],
      [14, 200, -18, 108, 22, .08, 'lilac'],
      [14, 236, -30, 152, 20, .2, 'rose'],
    ],
    leaves: [[14, 252, -28, 150, 14], [14, 214, -70, 176, 12], [14, 236, -4, 196, 9]],
  })
  tulipGarden(context, 0, height, unit * .97, inks, {
    bend: [.15, .55],
    stems: [
      [30, 6, 46, -150, 25, -.08, 'rose'],
      [44, 6, 102, -128, 23, .24, 'sun'],
      [22, 6, 12, -114, 22, -.36, 'coral'],
      [56, 6, 154, -100, 21, .44, 'lilac'],
    ],
    leaves: [[28, 6, -10, -100, 14], [40, 6, 112, -76, 14], [34, 4, 60, -108, 10]],
  })
}

// Strawberries
function strawberry(context, x, y, size, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(size, size)
  context.lineWidth = 1 / size
  const opacity = context.globalAlpha
  context.strokeStyle = context.fillStyle = inks.red
  context.beginPath()
  context.moveTo(0, .62)
  context.bezierCurveTo(-.38, .5, -.6, 0, -.46, -.3)
  context.bezierCurveTo(-.34, -.52, .34, -.52, .46, -.3)
  context.bezierCurveTo(.6, 0, .38, .5, 0, .62)
  context.closePath()
  context.globalAlpha = opacity * .5 * inks.fill
  context.fill()
  context.globalAlpha = opacity
  context.stroke()
  context.fillStyle = inks.sun
  context.globalAlpha = opacity * .95
  const seeds = [[-.25, -.19], [0, -.25], [.25, -.19], [-.35, .04], [-.12, -.02], [.12, -.02], [.35, .04], [-.21, .23], [0, .2], [.21, .23], [-.08, .41], [.08, .41]]
  for (const [seedX, seedY] of seeds) {
    context.beginPath()
    context.ellipse(seedX, seedY, .032, .05, seedX, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = opacity
  context.strokeStyle = context.fillStyle = inks.green
  for (const [tipX, tipY] of [[-.46, -.26], [-.22, -.17], [.04, -.16], [.28, -.2], [.46, -.32]]) drawLeaf(context, 0, -.4, tipX, tipY, .07)
  context.beginPath()
  context.moveTo(0, -.4)
  context.quadraticCurveTo(.02, -.56, -.04, -.72)
  context.stroke()
  context.restore()
}

function trefoil(context, x, y, size, angle) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(size, size)
  context.lineWidth = 1.05 / size
  context.beginPath()
  context.moveTo(0, 0)
  context.quadraticCurveTo(.06, -.3, 0, -.5)
  context.stroke()
  drawLeaf(context, 0, -.5, 0, -1.2, .25)
  drawLeaf(context, -.02, -.5, -.55, -.97, .22)
  drawLeaf(context, .02, -.5, .55, -.97, .22)
  context.restore()
}

function strawberryBlossom(context, x, y, radius, angle, inks) {
  roundFlower(context, x, y, radius, angle, { ink: inks.petal, fill: inks.cream, fillAlpha: inks.whiteFill, width: .56 })
  flowerEye(context, x, y, radius * .3, inks.sun, .6, inks.gold)
}

function strawberryRunner(context, x, y, unit, inks) {
  context.save()
  context.translate(x, y)
  context.scale(unit, unit)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.2
  context.beginPath()
  context.moveTo(14, 12)
  context.bezierCurveTo(-24, 50, -64, 58, -110, 64)
  context.bezierCurveTo(-150, 70, -178, 64, -206, 50)
  context.moveTo(-24, 44)
  context.quadraticCurveTo(-30, 66, -27, 82)
  context.moveTo(-108, 64)
  context.quadraticCurveTo(-116, 74, -113, 82)
  context.moveTo(-68, 60)
  context.quadraticCurveTo(-74, 66, -73, 74)
  context.moveTo(-170, 66)
  context.quadraticCurveTo(-176, 74, -175, 80)
  context.stroke()
  trefoil(context, -4, 32, 34, -2.05)
  trefoil(context, -92, 62, 28, -.5)
  trefoil(context, -150, 68, 24, -1.1)
  trefoil(context, -204, 50, 22, -.7)
  strawberry(context, -26, 104, 30, .1, inks)
  strawberry(context, -113, 100, 25, -.12, inks)
  strawberryBlossom(context, -73, 80, 15, .3, inks)
  strawberryBlossom(context, -175, 88, 12, -.2, inks)
  context.restore()
}

function strawberryPlant(context, x, y, unit, inks) {
  context.save()
  context.translate(x, y)
  context.scale(unit, unit)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.2
  context.beginPath()
  context.moveTo(20, 6)
  context.bezierCurveTo(28, -120, 92, -196, 160, -168)
  context.moveTo(130, -184)
  context.quadraticCurveTo(140, -168, 136, -148)
  context.moveTo(160, -168)
  context.quadraticCurveTo(178, -160, 182, -146)
  context.moveTo(34, 6)
  context.quadraticCurveTo(46, -120, 70, -186)
  context.moveTo(26, 6)
  context.quadraticCurveTo(30, -90, 44, -142)
  context.stroke()
  trefoil(context, 14, 6, 60, -.3)
  trefoil(context, 36, 6, 52, .36)
  trefoil(context, 8, 6, 44, -.95)
  trefoil(context, 60, 6, 40, .9)
  strawberry(context, 136, -128, 30, .1, inks)
  strawberry(context, 182, -128, 24, -.14, inks)
  strawberryBlossom(context, 70, -196, 16, .2, inks)
  strawberryBlossom(context, 44, -150, 12, -.3, inks)
  context.restore()
}

function strawberries(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  strawberryRunner(context, width, 0, unit, inks)
  strawberryPlant(context, 0, height, unit, inks)
}

// Forget-me-nots
function forgetMeNotSpray(context, x, y, scale, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(scale, scale)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.1
  context.beginPath()
  context.moveTo(0, 4)
  context.bezierCurveTo(4, -48, -4, -104, -24, -134)
  context.quadraticCurveTo(-36, -150, -28, -158)
  context.stroke()
  drawLeaf(context, 1, -22, -27, -50, 7)
  drawLeaf(context, 0, -44, 25, -70, 6)
  const blooms = [[12, -94, 9.5, .2], [-16, -106, 9, -.3], [6, -120, 8, .5], [-28, -124, 7.5, .1], [-10, -140, 6.5, -.4], [-38, -142, 5.5, .3]]
  context.lineWidth = .8
  context.beginPath()
  for (const [bloomX, bloomY] of blooms) {
    context.moveTo(bloomX, bloomY)
    context.lineTo(bloomX * .3 - 6, bloomY + 9)
  }
  context.stroke()
  for (const [bloomX, bloomY, radius, tilt] of blooms) {
    roundFlower(context, bloomX, bloomY, radius, tilt, { ink: inks.blue, fillAlpha: .4 * inks.fill, width: .62 })
    flowerEye(context, bloomX, bloomY, radius * .32, inks.cream, inks.whiteFill, inks.sun)
  }
  context.strokeStyle = context.fillStyle = inks.rose
  context.lineWidth = .7
  const opacity = context.globalAlpha
  for (const [budX, budY, radius] of [[-31, -161, 3.2], [-23, -164, 2.6], [-38, -154, 2.8]]) {
    context.beginPath()
    context.arc(budX, budY, radius, 0, Math.PI * 2)
    context.globalAlpha = opacity * .45
    context.fill()
    context.globalAlpha = opacity
    context.stroke()
  }
  context.restore()
}

function forgetMeNots(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  forgetMeNotSpray(context, width - 5 * unit, 192 * unit, 1.17 * unit, -.78, inks)
  forgetMeNotSpray(context, width + 3 * unit, 186 * unit, 1.06 * unit, -.42, inks)
  forgetMeNotSpray(context, width - 10 * unit, 244 * unit, .91 * unit, -.1, inks)
  forgetMeNotSpray(context, 24 * unit, height + 13 * unit, 1.14 * unit, .34, inks)
  forgetMeNotSpray(context, 13 * unit, height + 18 * unit, .97 * unit, .72, inks)
  forgetMeNotSpray(context, 37 * unit, height + 15 * unit, .91 * unit, .05, inks)
}

// Wisteria
function seeded(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}

function pinnateLeaf(context, x, y, length, angle) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.lineWidth = .9
  context.beginPath()
  context.moveTo(0, 0)
  context.lineTo(0, -length)
  context.stroke()
  for (let pair = 1; pair <= 3; pair += 1) {
    const stemY = -length * pair / 4
    const leaflet = length * .3
    drawLeaf(context, 0, stemY, -leaflet, stemY - leaflet * .5, leaflet * .26)
    drawLeaf(context, 0, stemY, leaflet, stemY - leaflet * .5, leaflet * .26)
  }
  drawLeaf(context, 0, -length, 0, -length * 1.32, length * .08)
  context.restore()
}

function wisteriaRaceme(context, x, y, length, inks, random) {
  context.save()
  context.translate(x, y)
  context.strokeStyle = inks.green
  context.lineWidth = .9
  context.beginPath()
  context.moveTo(0, 0)
  context.quadraticCurveTo(3, length * .5, -1, length)
  context.stroke()
  const opacity = context.globalAlpha
  const count = Math.max(8, Math.round(length / 4.4))
  context.lineWidth = .7
  for (let index = 0; index < count; index += 1) {
    const t = index / (count - 1)
    const floretY = 4 + t * (length - 4)
    const spread = 2 + (1 - t) ** .8 * 11
    const size = 1.8 + (1 - t) * 4
    context.strokeStyle = context.fillStyle = t < .55 ? inks.lilac : inks.violet
    for (const side of index % 2 ? [-1, .08, 1] : [-.55, .55]) {
      context.beginPath()
      context.ellipse(side * spread * (.72 + random() * .28), floretY + Math.abs(side) * 1.4, size, size * .74, side * .7 + (random() - .5) * .5, 0, Math.PI * 2)
      context.globalAlpha = opacity * .42 * inks.fill
      context.fill()
      context.globalAlpha = opacity * .7
      context.stroke()
    }
  }
  context.restore()
}

function wisteriaVine(context, x, y, scale, flip, inks, racemes) {
  context.save()
  context.translate(x, y)
  context.scale(scale * flip, scale)
  const random = seeded(17)
  context.strokeStyle = inks.ochre
  context.lineWidth = 1.6
  context.beginPath()
  context.moveTo(14, 6)
  context.bezierCurveTo(-60, 30, -120, -4, -190, 22)
  context.bezierCurveTo(-220, 32, -240, 30, -262, 20)
  context.stroke()
  context.lineWidth = .9
  context.beginPath()
  context.moveTo(10, 14)
  context.bezierCurveTo(-50, 8, -110, 26, -170, 14)
  context.stroke()
  context.strokeStyle = context.fillStyle = inks.green
  for (const [leafX, leafY, length, angle] of [[-40, 20, 46, -2.2], [-146, 12, 40, 2.3], [-244, 26, 34, -2.5], [-96, 14, 30, -1.4]]) pinnateLeaf(context, leafX, leafY, length, angle)
  for (const [racemeX, racemeY, length] of racemes) wisteriaRaceme(context, racemeX, racemeY, length, inks, random)
  context.restore()
}

function wisteria(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  wisteriaVine(context, width, 0, unit * 1.11, 1, inks, [[-22, 16, 118], [-68, 22, 160], [-116, 12, 100], [-166, 18, 138], [-228, 28, 84]])
  wisteriaVine(context, 0, height - 195 * unit, unit * .89, -1, inks, [[-30, 18, 120], [-82, 20, 150], [-136, 12, 104], [-196, 22, 120]])
}

// Lily of the valley
function curvePoint([[x0, y0], [x1, y1], [x2, y2], [x3, y3]], t) {
  const u = 1 - t
  return [
    u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
    u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
  ]
}

function lilyBell(context, x, y, size, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(size, size)
  context.lineWidth = 1 / size
  const opacity = context.globalAlpha
  context.beginPath()
  context.moveTo(-.44, .5)
  context.bezierCurveTo(-.52, .05, -.34, -.32, 0, -.32)
  context.bezierCurveTo(.34, -.32, .52, .05, .44, .5)
  context.quadraticCurveTo(.36, .42, .27, .58)
  context.quadraticCurveTo(.14, .46, 0, .6)
  context.quadraticCurveTo(-.14, .46, -.27, .58)
  context.quadraticCurveTo(-.36, .42, -.44, .5)
  context.closePath()
  context.fillStyle = inks.cream
  context.globalAlpha = opacity * inks.whiteFill
  context.fill()
  context.strokeStyle = inks.green
  context.globalAlpha = opacity
  context.stroke()
  context.restore()
}

function lilyStem(context, points, bells, inks) {
  context.strokeStyle = inks.green
  context.lineWidth = 1.2
  context.beginPath()
  context.moveTo(...points[0])
  context.bezierCurveTo(...points[1], ...points[2], ...points[3])
  context.stroke()
  context.lineWidth = .9
  for (const [t, size, drop] of bells) {
    const [stemX, stemY] = curvePoint(points, t)
    const bellX = stemX + size * .3
    const bellY = stemY + drop
    context.strokeStyle = inks.green
    context.beginPath()
    context.moveTo(stemX, stemY)
    context.quadraticCurveTo(bellX + size * .35, stemY + drop * .15, bellX, bellY - size * .3)
    context.stroke()
    lilyBell(context, bellX, bellY, size, -.12, inks)
  }
}

function lilyOfTheValley(context, x, y, scale, flip, inks) {
  context.save()
  context.translate(x, y)
  context.scale(scale * flip, scale)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.1
  drawLeaf(context, -2, 6, -34, -126, 21)
  drawLeaf(context, 4, 6, 46, -104, 18)
  lilyStem(context, [[0, 6], [2, -84], [32, -140], [96, -118]], [[.4, 13, 18], [.52, 14, 21], [.64, 13.5, 21], [.75, 12.5, 19], [.86, 10, 15], [.96, 7.5, 11]], inks)
  lilyStem(context, [[6, 6], [12, -50], [48, -88], [100, -66]], [[.5, 11, 16], [.65, 11, 16], [.8, 9.5, 13], [.94, 7, 10]], inks)
  lilyStem(context, [[-4, 6], [-8, -40], [-30, -70], [-56, -60]], [[.55, 9.5, 13], [.75, 8.5, 12], [.93, 6.5, 9]], inks)
  context.restore()
}

function lilies(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  lilyOfTheValley(context, width - 21 * unit, 184 * unit, unit * 1.23, -1, inks)
  lilyOfTheValley(context, 23 * unit, height + 5 * unit, unit * 1.14, 1, inks)
}

// Sunflowers
const sunPetal = { petals: 14, breadth: .24, notch: .02 }

function sunflowerHead(context, x, y, radius, angle, inks) {
  petalRing(context, x, y, radius, sunPetal, inks.sun, angle + Math.PI / 14, .29 * inks.fill)
  petalRing(context, x, y, radius * .9, sunPetal, inks.sun, angle, .29 * inks.fill)
  context.save()
  context.translate(x, y)
  context.scale(radius, radius)
  context.lineWidth = .9 / radius
  const opacity = context.globalAlpha
  context.strokeStyle = context.fillStyle = inks.brown
  context.beginPath()
  context.arc(0, 0, .4, 0, Math.PI * 2)
  context.globalAlpha = opacity * .48 * inks.fill
  context.fill()
  context.globalAlpha = opacity
  context.stroke()
  context.globalAlpha = opacity * .8
  for (let seed = 1; seed < 40; seed += 1) {
    const distance = .055 * Math.sqrt(seed)
    const turn = seed * 2.39996
    context.beginPath()
    context.arc(Math.cos(turn) * distance, Math.sin(turn) * distance, .02 + distance * .03, 0, Math.PI * 2)
    context.fill()
  }
  context.restore()
}

function bee(context, x, y, size, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(size, size)
  context.lineWidth = 1 / size
  const opacity = context.globalAlpha
  context.strokeStyle = inks.petal
  context.fillStyle = inks.cream
  for (const side of [-1, 1]) {
    context.beginPath()
    context.ellipse(side * .2 + .06, -.42, .22, .32, side * .5, 0, Math.PI * 2)
    context.globalAlpha = opacity * inks.whiteFill * .8
    context.fill()
    context.globalAlpha = opacity
    context.stroke()
  }
  context.strokeStyle = inks.brown
  context.fillStyle = inks.sun
  context.beginPath()
  context.ellipse(0, 0, .5, .34, 0, 0, Math.PI * 2)
  context.globalAlpha = opacity * .6 * inks.fill
  context.fill()
  context.globalAlpha = opacity
  context.stroke()
  context.lineWidth = 2.2 / size
  context.beginPath()
  context.moveTo(-.04, -.32)
  context.quadraticCurveTo(.04, 0, -.04, .32)
  context.moveTo(.2, -.29)
  context.quadraticCurveTo(.28, 0, .2, .29)
  context.stroke()
  context.fillStyle = inks.brown
  context.beginPath()
  context.arc(-.5, -.02, .16, 0, Math.PI * 2)
  context.fill()
  context.restore()
}

function beeTrail(context, points, inks) {
  context.save()
  context.strokeStyle = inks.brown
  context.lineWidth = 1
  context.setLineDash([2.5, 5])
  context.globalAlpha *= .6
  context.beginPath()
  context.moveTo(...points[0])
  context.bezierCurveTo(...points[1], ...points[2], ...points[3])
  context.stroke()
  context.restore()
}

function sunflowerCorner(context, x, y, unit, inks) {
  context.save()
  context.translate(x, y)
  context.scale(unit, unit)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.5
  context.beginPath()
  context.moveTo(16, 196)
  context.quadraticCurveTo(-34, 160, -32, 108)
  context.moveTo(16, 206)
  context.quadraticCurveTo(-100, 196, -114, 110)
  context.moveTo(16, 214)
  context.quadraticCurveTo(-150, 200, -172, 92)
  context.stroke()
  drawLeaf(context, -24, 160, -72, 130, 15)
  drawLeaf(context, -30, 150, 10, 122, 12)
  drawLeaf(context, -104, 176, -152, 168, 13)
  drawLeaf(context, -142, 170, -168, 132, 10)
  sunflowerHead(context, -32, 80, 30, .1, inks)
  sunflowerHead(context, -114, 88, 23, -.2, inks)
  petalRing(context, -172, 84, 9, sunPetal, inks.green, .3, .29 * inks.fill)
  context.restore()
}

function sunflowerPatch(context, x, y, unit, inks) {
  context.save()
  context.translate(x, y)
  context.scale(unit, unit)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.5
  context.beginPath()
  context.moveTo(30, 6)
  context.quadraticCurveTo(40, -80, 52, -122)
  context.moveTo(44, 6)
  context.quadraticCurveTo(110, -40, 150, -90)
  context.moveTo(36, 6)
  context.quadraticCurveTo(80, -20, 112, -40)
  context.stroke()
  drawLeaf(context, 40, -40, -6, -76, 15)
  drawLeaf(context, 46, -60, 92, -98, 14)
  drawLeaf(context, 96, -48, 140, -40, 12)
  sunflowerHead(context, 52, -152, 30, .1, inks)
  sunflowerHead(context, 152, -112, 22, -.2, inks)
  petalRing(context, 114, -46, 9, sunPetal, inks.green, .3, .29 * inks.fill)
  context.restore()
}

function sunflowers(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const unit = gardenUnit(width)
  const corner = ([x, y]) => [width + x * unit, y * unit]
  const sidebar = ([x, y]) => [x * unit, height + y * unit]
  sunflowerCorner(context, width, 0, unit, inks)
  beeTrail(context, [[-274, 122], [-244, 160], [-204, 98], [-244, 88]].map(corner), inks)
  bee(context, ...corner([-257, 85]), 13 * unit, -.2, inks)
  sunflowerPatch(context, 0, height, unit, inks)
  beeTrail(context, [[122, -155], [168, -174], [192, -130], [181, -192]].map(sidebar), inks)
  bee(context, ...sidebar([174, -204]), 12 * unit, .3, inks)
}

export const BACKGROUNDS = [
  { id: 'plain', name: 'Plain', icon: Square },
  { id: 'tulips', name: 'Tulips', icon: Flower2, opacity: .44, draw: tulips },
  { id: 'strawberries', name: 'Strawberries', icon: Cherry, opacity: .44, draw: strawberries },
  { id: 'forget-me-not', name: 'Forget-me-not', icon: Flower, opacity: .46, draw: forgetMeNots },
  { id: 'wisteria', name: 'Wisteria', icon: Grape, opacity: .44, draw: wisteria },
  { id: 'lily-bells', name: 'Lily Bells', icon: Bell, opacity: .46, draw: lilies },
  { id: 'sunflowers', name: 'Sunflowers', icon: Sun, opacity: .44, draw: sunflowers },
]
