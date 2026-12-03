// Renders quotes from static/quotes.tsv for the page named by #quotes[data-page].
// TSV columns: page, quote, author. Row order within a page is display order.
// A literal "\n" in a quote starts a new paragraph.
(function() {
  var el = document.getElementById('quotes');
  if (!el) return;
  var page = el.dataset.page;

  fetch('/static/quotes.tsv').then(function(r) { return r.text(); }).then(function(tsv) {
    tsv.split('\n').slice(1).forEach(function(line) {
      if (!line) return;
      var f = line.split('\t');
      if (f[0] !== page) return;

      var bq = document.createElement('blockquote');
      f[1].split('\\n').forEach(function(para) {
        var p = document.createElement('p');
        p.textContent = para;
        bq.appendChild(p);
      });
      el.appendChild(bq);

      if (f[2]) {
        var attr = document.createElement('p');
        var code = document.createElement('code');
        code.textContent = '- ' + f[2];
        attr.appendChild(code);
        el.appendChild(attr);
      }
    });
  });
})();
