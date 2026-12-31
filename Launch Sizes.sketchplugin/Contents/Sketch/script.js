// Launch Sizes: frames in the picture sizes that launch pages and directories ask for,
// and a check of the size and the weight of what you drew. Nothing leaves your Mac.

const SIZES = {
  logo: { name: 'Launch logo', width: 512, height: 512 },
  preview: { name: 'Launch link preview', width: 1200, height: 630 },
  screenshot: { name: 'Launch screenshot', width: 1280, height: 720 },
  small: { name: 'Launch screenshot, small', width: 800, height: 450 },
}
const ALL = ['logo', 'preview', 'screenshot', 'small']
const GAP = 100
const KB = 1000

// What a picture of this size and weight is good for. Pure, so that it can be tested without Sketch.
function verdict(width, height, bytes) {
  const lines = []
  const w = Math.round(width)
  const h = Math.round(height)
  if (w === h) {
    if (w < 256) lines.push('MEND  a logo of ' + w + ' px is smaller than the 256 px that forms ask for')
    else if (w < 512) lines.push('LOOK  square: fine for 256 px, some forms want 512 px')
    else lines.push('OK    square, large enough for a logo')
  } else if (w === 1200 && h === 630) {
    lines.push('OK    the size of a link preview in chats and posts')
  } else if (Math.abs(w / h - 16 / 9) < 0.01) {
    if (w < 800) lines.push('LOOK  16:9, but forms that name a size ask for 800 px wide or more')
    else lines.push('OK    16:9, the shape most forms ask for a screenshot')
  } else {
    lines.push('LOOK  ' + w + ' × ' + h + ' is not square, not 16:9 and not 1200 × 630: forms may crop it')
  }
  if (bytes > 5000 * KB) lines.push('MEND  ' + size(bytes) + ' as PNG: over the 5 MB that most forms stop at')
  else if (bytes > 1000 * KB) lines.push('LOOK  ' + size(bytes) + ' as PNG: many forms stop at 1 MB')
  else if (bytes > 500 * KB) lines.push('LOOK  ' + size(bytes) + ' as PNG: a few forms stop at 500 KB')
  else lines.push('OK    ' + size(bytes) + ' as PNG')
  return lines
}

function size(bytes) {
  return bytes >= 1000 * KB ? (bytes / 1000 / KB).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / KB)) + ' KB'
}

// The free place to the right of all that stands on the page.
function startOf(frames) {
  if (!frames.length) return { x: 0, y: 0 }
  return {
    x: Math.max.apply(null, frames.map(f => f.x + f.width)) + GAP,
    y: Math.min.apply(null, frames.map(f => f.y)),
  }
}

function add(keys) {
  const sketch = require('sketch')
  const doc = sketch.getSelectedDocument()
  if (!doc) return sketch.UI.message('Open a document first.')
  const page = doc.selectedPage
  const at = startOf(page.layers.map(l => l.frame))
  const made = keys.map(k => {
    const s = SIZES[k]
    const frame = new sketch.Artboard({ name: s.name, parent: page, frame: new sketch.Rectangle(at.x, at.y, s.width, s.height) })
    frame.exportFormats = [{ size: '1x', fileFormat: 'png' }]
    at.x += s.width + GAP
    return frame
  })
  doc.selectedLayers = made
  if (doc.centerOnLayer) doc.centerOnLayer(made[0])
  sketch.UI.message(made.length === 1 ? 'Added ' + made[0].name + '.' : 'Added ' + made.length + ' frames.')
  return made
}

function check() {
  const sketch = require('sketch')
  const doc = sketch.getSelectedDocument()
  const chosen = doc ? doc.selectedLayers.layers.filter(l => l.type === 'Artboard' || l.type === 'Frame' || l.type === 'Graphic') : []
  if (!chosen.length) return sketch.UI.message('Select one frame or more first.')
  const text = chosen.map(l => {
    const png = sketch.export(l, { formats: 'png', scales: '1', output: false })
    return l.name + '\n' + verdict(l.frame.width, l.frame.height, png.length).join('\n')
  }).join('\n\n')
  console.log(text)
  sketch.UI.alert('Launch Sizes', text)
  return text
}

var addAll = () => add(ALL)
var addLogo = () => add(['logo'])
var addPreview = () => add(['preview'])
var addScreenshot = () => add(['screenshot'])
var addSmall = () => add(['small'])

if (typeof module !== 'undefined' && module.exports) module.exports = { verdict, size, startOf, SIZES }
