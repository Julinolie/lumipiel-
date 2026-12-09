{
  // Menú en celular
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');
  const setMenu = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Cerrar' : 'Menú'; };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Escenas: aparición, encabezado y paralaje suave
  document.documentElement.classList.add('js');
  const top = document.getElementById('top');
  const scenes = document.querySelectorAll('.scene');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.18 });
    scenes.forEach(s => io.observe(s));
  } else scenes.forEach(s => s.classList.add('in'));
  const par = [...document.querySelectorAll('[data-par]')];
  let ticking = false;
  const onScroll = () => {
    top.classList.toggle('solid', scrollY > 20);
    if (!reduce) par.forEach(el => {
      const r = el.getBoundingClientRect();
      const d = (r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.par);
      el.style.translate = `0 ${d.toFixed(1)}px`;
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Sticker: vista previa en vivo, sin guardar datos
  const SVGNS = 'http://www.w3.org/2000/svg';
  const input = document.getElementById('nombre');
  const frase = document.getElementById('stFrase');
  const nombre = document.getElementById('stNombre');
  const title = document.getElementById('stTxt');
  const LINE_W = 40, MAX = 4.2, MIN = 2.6;

  const fitOne = (el, maxW, max, min) => {
    let fs = max; el.setAttribute('font-size', fs);
    while (fs > min && el.getComputedTextLength() > maxW) { fs -= 0.1; el.setAttribute('font-size', fs.toFixed(2)); }
    return el.getComputedTextLength() <= maxW;
  };

  const drawName = () => {
    const txt = input.value.replace(/\s+/g, ' ').trim();
    nombre.textContent = '';
    nombre.setAttribute('y', '23.2');
    if (txt) {
      nombre.textContent = txt;
      if (!fitOne(nombre, LINE_W, MAX, MIN)) {
        // nombre muy largo: dos líneas sobre la línea «Para»
        const words = txt.split(' ');
        let cut = Math.ceil(txt.length / 2);
        if (words.length > 1) {
          let acc = 0, best = 1, bestDiff = 1e9;
          for (let i = 1; i < words.length; i++) { acc += words[i - 1].length + 1; const d = Math.abs(acc - txt.length / 2); if (d < bestDiff) { bestDiff = d; best = i; } }
          var parts = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
        } else {
          var parts = [txt.slice(0, cut) + '-', txt.slice(cut)];
        }
        nombre.textContent = '';
        parts.forEach((p, i) => {
          const t = document.createElementNS(SVGNS, 'tspan');
          t.setAttribute('x', '38.6'); t.setAttribute('y', i ? '23.3' : '19.6');
          t.textContent = p; nombre.appendChild(t);
        });
        let fs = 3.4; nombre.setAttribute('font-size', fs);
        const widest = () => Math.max(...[...nombre.children].map(t => t.getComputedTextLength()));
        while (fs > 1.8 && widest() > LINE_W) { fs -= 0.1; nombre.setAttribute('font-size', fs.toFixed(2)); }
      }
    }
    title.textContent = `Sticker: ${frase.textContent}. Para: ${txt}`;
  };

  const drawFrase = () => {
    const v = document.querySelector('input[name=frase]:checked').value;
    frase.textContent = v;
    fitOne(frase, 58, 5, 3.6);
    drawName();
  };
  input.addEventListener('input', drawName);
  document.getElementById('stForm').addEventListener('submit', e => e.preventDefault());
  document.querySelectorAll('input[name=frase]').forEach(r => r.addEventListener('change', drawFrase));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(drawFrase);

  // Tarjeta: frente y reverso
  const front = document.getElementById('cardFront'), back = document.getElementById('cardBack');
  const bInstr = document.getElementById('verInstr'), bFront = document.getElementById('verFrente');
  const capF = document.querySelector('[data-side=front]'), capB = document.querySelector('[data-side=back]');
  const show = side => {
    const isBack = side === 'back';
    front.hidden = isBack; back.hidden = !isBack;
    capF.hidden = isBack; capB.hidden = !isBack;
    bInstr.hidden = isBack; bFront.hidden = !isBack;
    const img = isBack ? back : front;
    img.classList.remove('flip'); void img.offsetWidth; img.classList.add('flip');
    (isBack ? bFront : bInstr).focus({ preventScroll: true });
  };
  bInstr.addEventListener('click', () => show('back'));
  bFront.addEventListener('click', () => show('front'));
}
