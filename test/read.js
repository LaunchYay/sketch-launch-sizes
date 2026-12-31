var s = require('sketch'); var d = s.getSelectedDocument(); var L = d.selectedPage.layers
var got = L.map(function (l) { return [l.type, l.name, l.frame.x, l.frame.y, l.frame.width, l.frame.height].join(' ') })
console.log(got.join('\n'))
var want = ['512x512', '1200x630', '1280x720', '800x450', '512x512'].join()
var sizes = L.map(function (l) { return l.frame.width + 'x' + l.frame.height }).join()
var clash = false
for (var i = 1; i < L.length; i++) if (L[i].frame.x < L[i - 1].frame.x + L[i - 1].frame.width) clash = true
var f = L[1]
new s.Shape({ parent: f, name: 'Ground', frame: new s.Rectangle(0, 0, 1200, 630), style: { fills: ['#FFD400'] } })
new s.Text({ parent: f, text: 'Our product', frame: new s.Rectangle(80, 240, 900, 140), style: { fontSize: 96 } })
d.selectedLayers = [L[0], f]
var png = s.export(f, { formats: 'png', scales: '1', output: false })
console.log('png', png.length, 'export', JSON.stringify(f.exportFormats))
console.log('RESULT ' + (sizes === want && !clash && png.length > 1000 ? 'ok' : 'WRONG ' + sizes + ' ' + clash))
