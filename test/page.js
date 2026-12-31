var s = require('sketch'); var d = s.getSelectedDocument() || s.getDocuments()[0]
console.log('documents', s.getDocuments().length, 'selected', !!s.getSelectedDocument())
if (d) { new s.Page({ name: 'Try', parent: d, selected: true }); console.log('page', d.selectedPage.name, d.selectedPage.layers.length) }
