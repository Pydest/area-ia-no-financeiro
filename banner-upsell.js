/* Faixa da Implementação Guiada 30 Dias na área de alunos.
   Para quem pagou por MB WAY ou Multibanco e não passou pela página de oferta depois da compra. */
(function () {
  var URL_OFERTA = 'oferta-implementacao.html?src=area';
  var CHAVE = 'faixa_impl30_fechada';

  function fechada() {
    try { return sessionStorage.getItem(CHAVE) === '1'; } catch (e) { return false; }
  }
  function fechar() {
    try { sessionStorage.setItem(CHAVE, '1'); } catch (e) {}
  }

  function montar() {
    if (fechada() || document.getElementById('faixaImpl30')) return;
    var view = document.getElementById('view');
    if (!view || !view.parentNode) return;

    var css = document.createElement('style');
    css.textContent =
      '#faixaImpl30{display:flex;align-items:center;gap:14px;margin:14px auto 0;max-width:980px;' +
      'padding:14px 16px;border-radius:14px;background:#1a1410;border:1px solid #E7652B;color:#f3efe9;' +
      'font:15px/1.4 inherit;box-sizing:border-box}' +
      '#faixaImpl30 .fi-tx{flex:1}' +
      '#faixaImpl30 b{color:#fff}' +
      '#faixaImpl30 a.fi-bt{flex:none;background:#E7652B;color:#000;font-weight:700;text-decoration:none;' +
      'padding:10px 14px;border-radius:10px;white-space:nowrap}' +
      '#faixaImpl30 button{flex:none;background:none;border:0;color:#a89f95;font-size:20px;cursor:pointer;padding:4px}' +
      '@media(max-width:640px){#faixaImpl30{flex-wrap:wrap;margin:10px 10px 0}#faixaImpl30 a.fi-bt{width:100%;text-align:center}}';
    document.head.appendChild(css);

    var d = document.createElement('div');
    d.id = 'faixaImpl30';
    d.innerHTML =
      '<div class="fi-tx"><b>Implementação Guiada 30 Dias com o Claude.</b> ' +
      'Um passo por dia, com ficheiros de uma empresa de exemplo, para pôr o que aprende aqui a funcionar no seu fecho.</div>' +
      '<a class="fi-bt" href="' + URL_OFERTA + '">Ver a implementação →</a>' +
      '<button type="button" aria-label="Fechar">×</button>';
    d.querySelector('button').onclick = function () { fechar(); d.remove(); };
    view.parentNode.insertBefore(d, view);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
