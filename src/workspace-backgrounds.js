import { FileText, Flower, Flower2, Grid3X3, Leaf, Sprout, Square, Sun, Waves } from 'lucide-react'

function paperGrain(context, width, height, { accent }) {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 127
  const tileContext = tile.getContext('2d')
  const pixels = tileContext.createImageData(tile.width, tile.height)
  const red = Number.parseInt(accent.slice(1, 3), 16)
  const green = Number.parseInt(accent.slice(3, 5), 16)
  const blue = Number.parseInt(accent.slice(5, 7), 16)
  let seed = 91
  for (let index = 0; index < pixels.data.length; index += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    pixels.data[index] = red
    pixels.data[index + 1] = green
    pixels.data[index + 2] = blue
    pixels.data[index + 3] = (seed >>> 24) < 121 ? (seed >>> 17) % 62 : 0
  }
  tileContext.putImageData(pixels, 0, 0)
  context.fillStyle = context.createPattern(tile, 'repeat')
  context.fillRect(0, 0, width, height)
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

function sprig(context, x, y, scale, angle) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(scale, scale)
  context.lineWidth = 1.25
  context.beginPath()
  context.moveTo(0, 4)
  context.bezierCurveTo(-16, -39, 11, -99, -11, -160)
  context.stroke()
  const leaves = [
    [-5, -26, -49, -50, 11], [-4, -46, 34, -72, 10], [-1, -63, -42, -91, 11],
    [1, -82, 31, -111, 9], [0, -103, -34, -129, 9], [-4, -120, 17, -148, 8],
    [-9, -146, -21, -172, 7],
  ]
  for (const leaf of leaves) drawLeaf(context, ...leaf)
  context.restore()
}

function botanicalCorners(context, width, height, { accent }) {
  context.strokeStyle = context.fillStyle = accent
  const scale = Math.min(1.24, .56 + width / 1140)
  sprig(context, width - 37, -20, scale, 3.77)
  context.globalAlpha = .72
  sprig(context, width - 2, 2, scale * .75, 3.24)
  context.globalAlpha = 1
  sprig(context, 38, height + 36, scale, .46)
  sprig(context, 15, height + 17, scale * .66, -.26)
}

function drawContours(context, x, y, scale, rotation) {
  context.save()
  context.translate(x, y)
  context.rotate(rotation)
  context.scale(scale, scale * .73)
  context.lineWidth = 1.1
  for (let ring = 0; ring < 9; ring += 1) {
    const distance = 26 + ring * 17
    context.globalAlpha = 1 - ring * .064
    context.beginPath()
    for (let step = 0; step <= 96; step += 1) {
      const angle = step * Math.PI / 48
      const radius = distance * (1 + .13 * Math.sin(angle * 3 + .4) + .08 * Math.cos(angle * 2))
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      if (step === 0) context.moveTo(x, y)
      else context.lineTo(x, y)
    }
    context.closePath()
    context.stroke()
  }
  context.restore()
}

function contourLines(context, width, height, { accent }) {
  context.strokeStyle = accent
  const scale = Math.min(1.28, .64 + width / 1120)
  drawContours(context, width - 32, -12, scale, -.52)
  drawContours(context, width - 115, height + 62, scale * 1.25, .24)
}

function wash(context, width, height, x, y, radius, color, opacity) {
  context.save()
  context.scale(1, .68)
  const gradient = context.createRadialGradient(x, y / .68, 0, x, y / .68, radius)
  const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0')
  gradient.addColorStop(0, color + alpha)
  gradient.addColorStop(1, color + '00')
  context.fillStyle = gradient
  context.fillRect(0, 0, width, height / .68)
  context.restore()
}

function windowLight(context, width, height, { accent, wash: tint }) {
  wash(context, width, height, width * .84, height * .03, Math.max(240, width * .57), tint, .88)
  wash(context, width, height, width * .15, height * 1.05, Math.max(245, width * .73), accent, .28)
}

const floralInk = {
  light: { green: '#667b5b', rose: '#b66484', violet: '#81659d', gold: '#ab7a40', ochre: '#b78b62' },
  dark: { green: '#99bf99', rose: '#edabc4', violet: '#cbb1ed', gold: '#e4be7e', ochre: '#e6c8a2' },
}
const daisy = { petals: 9, breadth: .27, notch: .03 }
const cherry = { petals: 5, breadth: .58, notch: .13 }
const printFlower = { petals: 5, breadth: .50, notch: .06 }

function drawFlower(context, x, y, radius, shape, petalInk, centerInk, angle) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(radius, radius)
  context.lineWidth = .92 / radius
  context.strokeStyle = context.fillStyle = petalInk
  const opacity = context.globalAlpha
  const breadth = shape.breadth
  for (let index = 0; index < shape.petals; index += 1) {
    context.beginPath()
    context.moveTo(0, -.12)
    context.bezierCurveTo(-breadth * .56, -.38, -breadth, -.8, -breadth * .41, -.97)
    context.quadraticCurveTo(-breadth * .14, -1.09, 0, -1 + shape.notch)
    context.quadraticCurveTo(breadth * .20, -1.07, breadth * .47, -.98)
    context.bezierCurveTo(breadth, -.77, breadth * .48, -.36, 0, -.12)
    context.closePath()
    context.globalAlpha = opacity * .29
    context.fill()
    context.globalAlpha = opacity
    context.stroke()
    context.rotate(Math.PI * 2 / shape.petals)
  }
  context.strokeStyle = context.fillStyle = centerInk
  context.beginPath()
  context.arc(0, 0, .20, 0, Math.PI * 2)
  context.globalAlpha = opacity * .66
  context.fill()
  context.stroke()
  for (let index = 0; index < shape.petals; index += 1) {
    context.beginPath()
    context.moveTo(0, -.19)
    context.lineTo(0, -.32)
    context.stroke()
    context.rotate(Math.PI * 2 / shape.petals)
  }
  context.restore()
}

function wildflowerCluster(context, x, y, scale, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(scale, scale)
  const stems = [
    [-16, -83, -75, 14, inks.ochre, .24],
    [-7, -61, -121, 16, inks.violet, -.18],
    [3, -25, -107, 19, inks.rose, .36],
    [14, 8, -63, 12, inks.ochre, .02],
    [-12, -48, -54, 9, inks.violet, .45],
  ]
  for (const [baseX, tipX, tipY, radius, petalInk, tilt] of stems) {
    const bendX = baseX + (tipX - baseX) * .20
    const bendY = tipY * .63
    context.strokeStyle = context.fillStyle = inks.green
    context.lineWidth = 1.2
    context.beginPath()
    context.moveTo(baseX, 5)
    context.quadraticCurveTo(bendX, bendY, tipX, tipY)
    context.stroke()
    const leafX = (baseX + 2 * bendX + tipX) / 4
    const leafY = (5 + 2 * bendY + tipY) / 4
    drawLeaf(context, leafX, leafY, leafX - 24, leafY - 20, 6)
    drawLeaf(context, leafX, leafY - 2, leafX + 18, leafY - 23, 5)
    drawFlower(context, tipX, tipY, radius, daisy, petalInk, inks.gold, tilt)
  }
  context.restore()
}

function wildflowers(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const scale = Math.min(1.37, .70 + width / 1230)
  wildflowerCluster(context, width - 27, 207, scale, -.24, inks)
  context.globalAlpha = .80
  wildflowerCluster(context, 56, height + 33, scale * .70, .59, inks)
}

function blossomBranch(context, x, y, scale, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(scale, scale)
  context.strokeStyle = inks.ochre
  context.lineWidth = 1.7
  context.beginPath()
  context.moveTo(14, -27)
  context.bezierCurveTo(-33, 16, -102, 18, -176, 72)
  context.moveTo(-67, 22)
  context.quadraticCurveTo(-87, 11, -102, -7)
  context.moveTo(-104, 35)
  context.quadraticCurveTo(-109, 55, -132, 77)
  context.moveTo(-29, 7)
  context.quadraticCurveTo(-39, 29, -56, 47)
  context.stroke()
  const flowers = [
    [-23, 2, 17, .25], [-58, 46, 16, .65], [-76, 24, 23, -.12],
    [-102, -6, 11, .16], [-128, 49, 17, .44], [-133, 76, 13, .02], [-174, 72, 10, .5],
  ]
  for (const [flowerX, flowerY, radius, tilt] of flowers) {
    drawFlower(context, flowerX, flowerY, radius, cherry, inks.rose, inks.gold, tilt)
  }
  context.fillStyle = context.strokeStyle = inks.rose
  context.lineWidth = .7
  const petals = [[-158, 105, .54], [-99, 105, -.52], [-45, 79, .88], [-199, 85, -.39]]
  for (const [petalX, petalY, tilt] of petals) {
    context.beginPath()
    context.ellipse(petalX, petalY, 6, 3.3, tilt, 0, Math.PI * 2)
    context.fill()
    context.stroke()
  }
  context.restore()
}

function cherryBloom(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const scale = Math.min(1.16, .54 + width / 1300)
  blossomBranch(context, width + 1, 22, scale, -.12, inks)
  context.globalAlpha = .75
  blossomBranch(context, 5, height - 11, scale * .60, 3.02, inks)
}

function lavenderStem(context, x, y, scale, angle, inks) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.scale(scale, scale)
  context.strokeStyle = context.fillStyle = inks.green
  context.lineWidth = 1.1
  context.beginPath()
  context.moveTo(0, 5)
  context.quadraticCurveTo(3, -65, -9, -146)
  context.stroke()
  drawLeaf(context, 0, -25, -28, -59, 4)
  drawLeaf(context, 0, -42, 21, -76, 3.5)
  context.strokeStyle = context.fillStyle = inks.violet
  context.lineWidth = .72
  const opacity = context.globalAlpha
  for (let step = 0; step < 9; step += 1) {
    const budX = -3 - step * .65
    const budY = -79 - step * 7.5
    const size = 1 - step * .064
    for (const side of [-1, 1]) {
      context.beginPath()
      context.ellipse(budX + side * 4.5 * size, budY - (side + 1) * 1.4, 5.7 * size, 2.9 * size, side * -.8, 0, Math.PI * 2)
      context.globalAlpha = opacity * .62
      context.fill()
      context.globalAlpha = opacity
      context.stroke()
    }
  }
  context.restore()
}

function lavender(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const scale = Math.min(1.20, .65 + width / 1350)
  lavenderStem(context, width - 8, 171, scale, -.59, inks)
  lavenderStem(context, width - 3, 180, scale * .88, -.36, inks)
  lavenderStem(context, width - 12, 189, scale * .83, -.90, inks)
  context.globalAlpha = .78
  lavenderStem(context, 28, height + 32, scale * .84, .70, inks)
  lavenderStem(context, 32, height + 20, scale * .76, .94, inks)
  lavenderStem(context, 23, height + 31, scale * .87, .45, inks)
}

function floralPrint(context, width, height, { dark }) {
  const inks = dark ? floralInk.dark : floralInk.light
  const spacing = width < 400 ? 61 : 75
  for (let row = 0, y = 17; y < height; row += 1, y += spacing * .85) {
    const offset = row % 2 ? spacing * .50 : 0
    for (let column = 0, x = 12 + offset; x < width; column += 1, x += spacing) {
      const variation = (row * 2 + column) % 3
      drawFlower(context, x, y, 6 + variation, printFlower, variation ? inks.rose : inks.violet, inks.gold, variation * .41)
      context.strokeStyle = context.fillStyle = inks.green
      context.lineWidth = .73
      drawLeaf(context, x + 5, y + 6, x + 14, y + 5, 2.9)
      drawLeaf(context, x + 4, y + 6, x + 7, y + 14, 2.4)
    }
  }
}

export const BACKGROUNDS = [
  { id: 'plain', name: 'Plain', icon: Square },
  { id: 'wildflowers', name: 'Wildflowers', icon: Flower, opacity: .34, draw: wildflowers },
  { id: 'blossoms', name: 'Cherry Bloom', icon: Flower2, opacity: .32, draw: cherryBloom },
  { id: 'lavender', name: 'Lavender', icon: Sprout, opacity: .33, draw: lavender },
  { id: 'floral-print', name: 'Floral Print', icon: Grid3X3, opacity: .22, draw: floralPrint },
  { id: 'grain', name: 'Paper', icon: FileText, opacity: .30, draw: paperGrain },
  { id: 'botanical', name: 'Leaves', icon: Leaf, opacity: .30, draw: botanicalCorners },
  { id: 'contours', name: 'Contours', icon: Waves, opacity: .26, draw: contourLines },
  { id: 'light', name: 'Daylight', icon: Sun, opacity: .54, draw: windowLight },
]
