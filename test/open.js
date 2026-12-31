var s = require('sketch'); var d
try { d = new s.Document(); console.log('new document', s.version.sketch) }
catch (e) {
  console.log('no new document without a licence, opening one instead: ' + e)
  s.Document.open(PATH, function (err, doc) { console.log('opened', String(err), doc ? doc.selectedPage.name + ' ' + doc.selectedPage.layers.length : '') })
}
console.log('documents', s.getDocuments().length)
