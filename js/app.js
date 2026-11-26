/* Feeds the Good — site behaviour (vanilla JS, no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => matchMedia('(min-width: 768px)').matches;
  const heroDesk = () => matchMedia('(min-width: 1024px)').matches;

  /* ---------- Scale the 1288×884 design to the full viewport width ---------- */
  const canvas = $('#canvas'), frame = $('#frame');
  let scale = 1;
  function fit() {
    if (!heroDesk()) { canvas.style.transform = ''; frame.style.height = ''; scale = 1; return; }
    scale = document.documentElement.clientWidth / 1288;
    canvas.style.transform = `scale(${scale})`;
    frame.style.height = Math.round(884 * scale) + 'px';
  }
  addEventListener('resize', fit); fit();

  /* ---------- Toast ---------- */
  const toast = $('#toast'); let tt;
  const ICONS = {
    paw: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="16" rx="4.6" ry="3.8"/><ellipse cx="6" cy="11" rx="1.9" ry="2.4"/><ellipse cx="9.6" cy="7.4" rx="1.9" ry="2.5"/><ellipse cx="14.4" cy="7.4" rx="1.9" ry="2.5"/><ellipse cx="18" cy="11" rx="1.9" ry="2.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 7 5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.4 3.3 4 6.4C19 15.6 12 20 12 20Z"/></svg>',
    bone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4a2.5 2.5 0 0 0-2.3 3.5A2.5 2.5 0 1 0 7.6 11l5.4 5.4a2.5 2.5 0 1 0 3.5 2.4A2.5 2.5 0 1 0 19 15.4l-5.4-5.4A2.5 2.5 0 1 0 11 5.5 2.5 2.5 0 0 0 7.5 4Z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.4 10.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/></svg>',
    dog: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 6c-1.7 0-3 2.6-3 5 0 1.3.8 2 1.7 1.6L5 12v4a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-4l1.3.6c.9.4 1.7-.3 1.7-1.6 0-2.4-1.3-5-3-5-1.2 0-2.3.5-3.2 1.2A7 7 0 0 0 12 6.5c-1 0-2 .2-2.8.7C8.3 6.5 6.2 6 5 6Z"/></svg>',
    cat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3l4 4h8l4-4v9a8 8 0 0 1-16 0Z"/></svg>',
    rabbit: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2c1.5 0 2 3 2 6.2.3-.1.7-.2 1-.2s.7.1 1 .2C13 5 13.5 2 15 2s1.5 4-.4 7.3A6 6 0 0 1 12 21a6 6 0 0 1-2.6-11.7C7.5 6 7.5 2 9 2Z"/></svg>',
    clinic: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  };
  function showToast(msg, icon = 'paw', action) {
    toast.innerHTML = `<span class="toast-ic">${ICONS[icon] || ''}</span><span class="toast-msg"></span>`;
    toast.querySelector('.toast-msg').textContent = msg;
    toast.classList.toggle('has-action', !!action);
    if (action) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'toast-act'; b.textContent = action.label;
      b.addEventListener('click', () => { action.fn(); toast.classList.add('opacity-0', 'translate-y-4'); toast.classList.remove('has-action'); });
      toast.appendChild(b);
    }
    const cartFootEl = $('#cartFoot'), bar = $('#pvBar');
    let lift = 24;
    if (document.getElementById('cart')?.classList.contains('is-open') && cartFootEl) lift = cartFootEl.offsetHeight + 14;
    else if (bar && bar.classList.contains('is-shown')) lift = bar.offsetHeight + 14;
    toast.style.bottom = lift + 'px';
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(tt);
    tt = setTimeout(() => { toast.classList.add('opacity-0', 'translate-y-4'); toast.classList.remove('has-action'); }, action ? 4500 : 2400);
  }

  /* Highlight matching headline word */
  const highlight = key => {
    $$('.word').forEach(w => w.classList.toggle('is-active', w.dataset.word === key));
  };
  $$('.word').forEach(w => { w.setAttribute('role', 'link'); w.tabIndex = 0; w.title = 'View ' + w.dataset.word; w.addEventListener('click', () => openProduct(w.dataset.word)); w.addEventListener('keydown', e => { if (e.key === 'Enter') openProduct(w.dataset.word); }); });

  /* ---------- Magnetic Get Started ---------- */
  const cta = $('#cta'), card = $('#card');
  if (!reduce) {
    card.addEventListener('mousemove', e => {
      if (!heroDesk()) return;
      const r = cta.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / scale, dy = (e.clientY - cy) / scale;
      const d = Math.hypot(dx, dy), radius = 260;
      if (d < radius) {
        const pull = (1 - d / radius) * 0.2;
        cta.style.transform = `translate(${dx * pull}px, ${dy * pull}px) scale(${1 + (1 - d / radius) * 0.08})`;
      } else cta.style.transform = '';
    });
    card.addEventListener('mouseleave', () => cta.style.transform = '');
  }
  cta.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    cta.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
    openModal();
  });

  /* ---------- Modal ---------- */
  const modal = $('#modal'), panel = $('#modalPanel'), bg = $('#modalBg'), cont = $('#continueBtn');
  let lastFocus, chosen = null;
  function pick(name) {
    chosen = name;
    $$('.plan').forEach(p => {
      const on = p.dataset.plan === name;
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-pressed', on);
    });
    cont.disabled = !name;
    cont.textContent = name ? `Add ${name} to my bowl` : 'Pick a plan to continue';
  }
  function openModal(pre) {
    lastFocus = document.activeElement;
    modal.classList.remove('hidden'); modal.classList.add('flex');
    requestAnimationFrame(() => {
      bg.classList.remove('opacity-0');
      panel.classList.remove('opacity-0', 'scale-95');
    });
    pick(pre || null);
    setTimeout(() => (pre ? cont : $('.plan')).focus(), 50);
  }
  function closeModal() {
    bg.classList.add('opacity-0');
    panel.classList.add('opacity-0', 'scale-95');
    setTimeout(() => { modal.classList.add('hidden'); modal.classList.remove('flex'); lastFocus && lastFocus.focus(); }, 250);
  }
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
  $$('.plan').forEach(p => p.addEventListener('click', () => pick(p.dataset.plan)));
  cont.addEventListener('click', () => { closeModal(); });
  $('#modalCalc').addEventListener('click', e => { e.preventDefault(); closeModal(); setTimeout(() => $('#calculator').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 260); });
  modal.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled])', panel), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!modal.classList.contains('hidden')) closeModal();
  });

  /* ---------- Characters ---------- */
  /* ---------- Mobile menu ---------- */
  const mBtn = $('#mMenuBtn'), mList = $('#mMenu'), mNav = $('#mNav');
  const mSet = o => { mList.hidden = !o; mBtn.setAttribute('aria-expanded', o); };
  mBtn.addEventListener('click', e => { e.stopPropagation(); mSet(mList.hidden); });
  mList.addEventListener('click', () => mSet(false));
  document.addEventListener('click', e => { if (!mNav.contains(e.target)) mSet(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') mSet(false); });
  const pups = [...$$('.d-head').map(h => h.closest('svg')), $('#dog')];   // mascots that perk up when the mouse is near
  if (!reduce && matchMedia('(hover: hover)').matches) addEventListener('mousemove', e => {
    pups.forEach(pup => {
      const r = pup.getBoundingClientRect(); if (!r.width) return;
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      pup.classList.toggle('is-excited', d < Math.max(160, r.width * 0.9));
    });
  }, { passive: true });
  const dog = $('#dog');
  dog.addEventListener('click', () => {
    dog.classList.remove('is-hop'); void dog.offsetWidth; dog.classList.add('is-hop');
    showToast('Woof! Time for something tasty', 'bone');
  });
  dog.addEventListener('animationend', () => dog.classList.remove('is-hop'));

  /* ============ Section 2: tabs, carousel, tips ============ */
  const PETS = {
    dogs: { bg: '#C9DEEA', slides: [['Natural food', 'for happy, healthy dogs'], ['Real ingredients,', 'no fillers or colours'], ['Right-sized meals', 'for puppies to seniors'], ['Treats, toys and gear,', 'all in one place']],
      tip: 'Dog Care', tips: ['Give fresh water and a daily walk to keep tails wagging.', 'Switch foods slowly, over 7–10 days.', 'Choose natural treats for a healthier snack.'] },
    cats: { bg: '#DCD6EE', slides: [['Tasty, balanced meals', 'for curious cats'], ['Rich in protein,', 'gentle on tummies'], ['Cosy beds and toys', 'they will love'], ['Simple food', 'a cat can count on']],
      tip: 'Cat Care', tips: ['Feed at the same times each day. Cats like routine.', 'Wet food helps indoor cats stay hydrated.', 'Give your cat a high place to rest and a toy to chase.'] },
    other: { bg: '#D6EADC', slides: [['Hay, veggies and pellets', 'for happy rabbits'], ['High in fibre,', 'good for digestion'], ['Chew toys and feeders', 'rabbits love'], ['Fresh food', 'every single day']],
      tip: 'Rabbit Care', tips: ['Fresh hay should be most of a rabbit’s diet.', 'Give a small amount of fresh veggies every day.', 'Always keep clean water within reach.'] },
    clinics: { bg: '#E6DFF2', slides: [['Vets you can trust,', 'close to home'], ['Easy check-ups', 'for every pet'], ['Friendly care', 'for nervous pets too'], ['Book a visit', 'in a few taps']],
      tip: 'Vet Care', tips: ['Book regular check-ups to catch problems early.', 'Keep vaccinations up to date.', 'Ask your vet about the right food and portions.'] },
  };
  const petCard = $('#petCard'), dotsEl = $('#dots'), sTitle = $('#slideTitle'), sSub = $('#slideSub');
  const tabs = $$('.pet-tab');
  let pet = 'dogs', slide = 0, tipIdx = 0, timer, paused = false;
  const CTAS = {
    dogs: ['Shop dog food', 'shop.html?f=dog', null],
    cats: ['Shop cat food', 'shop.html?f=cat', null],
    other: ['Shop rabbit food', 'shop.html?f=rabbit', null],
    clinics: ['Get clinic offers', '#join', 'Join the list below and we will send clinic offers'],
  };

  function renderDots() {
    dotsEl.innerHTML = '';
    PETS[pet].slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.type = 'button'; d.className = 'dot'; d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', `Slide ${i + 1}`); d.setAttribute('aria-selected', i === slide);
      d.addEventListener('click', () => { goSlide(i); restart(); });
      dotsEl.appendChild(d);
    });
  }
  function goSlide(i, instant) {
    slide = (i + PETS[pet].slides.length) % PETS[pet].slides.length;
    const [t, s] = PETS[pet].slides[slide];
    const swap = () => { sTitle.textContent = t; sSub.textContent = s; sTitle.classList.remove('is-out'); sSub.classList.remove('is-out'); };
    if (instant || reduce) swap();
    else { sTitle.classList.add('is-out'); sSub.classList.add('is-out'); setTimeout(swap, 280); }
    $$('.dot', dotsEl).forEach((d, k) => d.setAttribute('aria-selected', k === slide));
  }
  // autoplay: step through the slides, then move on to the next pet tab
  function advance() {
    if (slide < PETS[pet].slides.length - 1) goSlide(slide + 1);
    else selectPet(Object.keys(PETS)[(Object.keys(PETS).indexOf(pet) + 1) % Object.keys(PETS).length]);
  }
  function restart() { clearInterval(timer); if (!reduce && !paused) timer = setInterval(advance, 6000); }
  petCard.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' && e.target.closest('#dots')) { goSlide(slide + 1); restart(); }
    if (e.key === 'ArrowLeft' && e.target.closest('#dots')) { goSlide(slide - 1); restart(); }
  });
  $('#petCta').addEventListener('click', () => { const msg = CTAS[pet][2]; if (msg) showToast(msg, 'heart'); });
  petCard.addEventListener('mouseenter', () => clearInterval(timer));
  petCard.addEventListener('mouseleave', restart);
  let sx = null;
  petCard.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  petCard.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { goSlide(slide + (dx < 0 ? 1 : -1)); restart(); }
  });

  function setTip() {
    const p = PETS[pet];
    $('#tipTitle').textContent = p.tip;
    $('#tipIcon').innerHTML = ICONS[{ dogs: 'dog', cats: 'cat', other: 'rabbit', clinics: 'clinic' }[pet]];
    $('#tipText').textContent = p.tips[tipIdx % p.tips.length];
    $('#tipCount').textContent = `${(tipIdx % p.tips.length) + 1} / ${p.tips.length}`;
  }
  function selectPet(key, focus) {
    pet = key; slide = 0; tipIdx = 0;
    tabs.forEach(t => {
      const on = t.dataset.tab === key;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    petCard.setAttribute('aria-labelledby', 'tab-' + key);
    petCard.style.backgroundColor = PETS[key].bg;
    $$('.illus', petCard).forEach(im => im.classList.toggle('is-on', im.dataset.illus === key));
    const cta = CTAS[key]; const ctaEl = $('#petCta'); ctaEl.firstChild.textContent = cta[0] + ' '; ctaEl.setAttribute('href', cta[1]);
    renderDots(); goSlide(0); setTip(); restart();
    $('#tipWrap').classList.remove('opacity-0', 'pointer-events-none');
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectPet(t.dataset.tab));
    t.addEventListener('keydown', e => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); selectPet(tabs[(i + k + tabs.length) % tabs.length].dataset.tab, true); }
    });
  });

  $('#tipNext').addEventListener('click', () => {
    const txt = $('#tipText'); tipIdx++;
    txt.classList.add('opacity-0'); setTimeout(() => { setTip(); txt.classList.remove('opacity-0'); }, 180);
  });
  $('#tipClose').addEventListener('click', () => {
    $('#tipWrap').classList.add('opacity-0', 'pointer-events-none');
    showToast('Tip hidden. Pick another tab to see it again.', 'info');
  });

  selectPet('dogs');

  /* ============ Products + cart ============ */
  const PRODUCTS = [
    {'id':'mini','name':'Mini Bites','desc':'Small kibble for small mouths and growing pups.','kind':'food','pets':['dog'],'cat':'Dog food · Puppy · Adult','bg':'#F9DCCF','img':'assets/images/bag-mini.svg','sizes':['1kg','3kg'],'price':{'1kg':449,'3kg':1199},'badge':'Puppy fave'},
    {'id':'daily','name':'Daily Bowl','desc':'A complete everyday meal for happy, healthy adults.','kind':'food','pets':['dog'],'cat':'Dog food · Adult','bg':'#C9DEEA','img':'assets/images/bag-daily.svg','sizes':['1kg','3kg'],'price':{'1kg':399,'3kg':1049},'badge':'Bestseller'},
    {'id':'special','name':'Special Care','desc':'Gentle, single-protein recipe for sensitive tummies.','kind':'food','pets':['dog'],'cat':'Dog food · Adult · Senior','bg':'#DCD6EE','img':'assets/images/bag-special.svg','sizes':['1kg','3kg'],'price':{'1kg':549,'3kg':1499}},
    {'id':'nature','name':'Nature Raw','desc':'Grain-free and raw-inspired for active explorers.','kind':'food','pets':['dog'],'cat':'Dog food · Puppy · Adult','bg':'#D6EADC','img':'assets/images/bag-nature.svg','sizes':['1kg','3kg'],'price':{'1kg':599,'3kg':1599},'badge':'New'},
    {'id':'purr','name':'Purr Daily','desc':'Complete chicken meals for curious, cuddly cats.','kind':'food','pets':['cat'],'cat':'Cat food · Adult','bg':'#F7D6E0','img':'assets/images/bag-purr.svg','sizes':['1kg','3kg'],'price':{'1kg':499,'3kg':1349},'badge':'New'},
    {'id':'salmon','name':'Salmon Dream','desc':'Salmon-rich recipe for a shiny coat and happy tummy.','kind':'food','pets':['cat'],'cat':'Cat food · All ages','bg':'#CBE9E7','img':'assets/images/bag-salmon.svg','sizes':['1kg','3kg'],'price':{'1kg':649,'3kg':1749}},
    {'id':'meadow','name':'Meadow Hay Mix','desc':'Fibre-rich hay and veggie mix for happy rabbits.','kind':'food','pets':['rabbit'],'cat':'Rabbit food · Adult','bg':'#E4EDC8','img':'assets/images/bag-meadow.svg','sizes':['1kg','3kg'],'price':{'1kg':349,'3kg':899},'badge':'New'},
    {'id':'garden','name':'Garden Pellets','desc':'Gentle pellets with garden veggies for daily nibbling.','kind':'food','pets':['rabbit'],'cat':'Rabbit food · All ages','bg':'#F1DFC2','img':'assets/images/bag-garden.svg','sizes':['1kg','3kg'],'price':{'1kg':399,'3kg':1049}},
    {'id':'collar','name':'Soft Bell Collar','desc':'Padded, adjustable collar with a safety buckle and a little bell.','kind':'acc','pets':['dog','cat'],'cat':'Accessory · Dogs & cats','bg':'#F9D3DC','img':'assets/images/acc-collar.svg','sizes':['one'],'price':{'one':299}},
    {'id':'bowl','name':'Paw Print Bowl','desc':'Heavy ceramic bowl that stays put at mealtime. Dishwasher safe.','kind':'acc','pets':['dog','cat','rabbit'],'cat':'Accessory · All pets','bg':'#C9DEEA','img':'assets/images/acc-bowl.svg','sizes':['one'],'price':{'one':349},'badge':'Bestseller'},
    {'id':'ball','name':'Bouncy Chew Ball','desc':'Tough, bouncy natural-rubber ball for fetch and chewing.','kind':'acc','pets':['dog'],'cat':'Accessory · Dogs','bg':'#EAF2C2','img':'assets/images/acc-ball.svg','sizes':['one'],'price':{'one':199}},
    {'id':'leash','name':'Everyday Leash','desc':'Comfy 1.5 m leash with a padded handle and a strong clip.','kind':'acc','pets':['dog'],'cat':'Accessory · Dogs','bg':'#F9DCCF','img':'assets/images/acc-leash.svg','sizes':['one'],'price':{'one':449}},
    {'id':'mouse','name':'Catnip Mouse','desc':'Soft catnip-filled mouse for pouncing, kicking and cuddling.','kind':'acc','pets':['cat'],'cat':'Accessory · Cats','bg':'#DCD6EE','img':'assets/images/acc-mouse.svg','sizes':['one'],'price':{'one':149},'badge':'Cat fave'},
    {'id':'bed','name':'Cosy Cloud Bed','desc':'Plush round bed with a raised rim for the best naps.','kind':'acc','pets':['dog','cat'],'cat':'Accessory · Dogs & cats','bg':'#F3E5D2','img':'assets/images/acc-bed.svg','sizes':['one'],'price':{'one':899}},
    {'id':'feeder','name':'Hay Feeder Rack','desc':'Wooden rack that keeps hay fresh, clean and off the floor.','kind':'acc','pets':['rabbit'],'cat':'Accessory · Rabbits','bg':'#E4EDC8','img':'assets/images/acc-feeder.svg','sizes':['one'],'price':{'one':549}},
    {'id':'willow','name':'Willow Chew Ball','desc':'Woven willow ball, safe to chew and great for tooth care.','kind':'acc','pets':['rabbit'],'cat':'Accessory · Rabbits','bg':'#F1DFC2','img':'assets/images/acc-willow.svg','sizes':['one'],'price':{'one':179},'badge':'New'},
  ];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const rupee = n => '₹' + n.toLocaleString('en-IN');
  const szTxt = s => (s === 'one' ? 'Each' : s.replace('kg', ' kg'));
  const grid = $('#productGrid');
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="product reveal" data-id="${p.id}" data-tags="${[...p.pets, p.kind === 'acc' ? 'acc' : 'food'].join(' ')}" style="--bg:${p.bg};transition-delay:${i * 90}ms">
      <div class="product-art">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <button type="button" class="heart" aria-label="Save ${p.name}" aria-pressed="false">
          <svg viewBox="0 0 24 24" class="w-5 h-5" aria-hidden="true"><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 7 5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.4 3.3 4 6.4C19 15.6 12 20 12 20Z"/></svg>
        </button>
        <img loading="lazy" decoding="async" src="${p.img}" width="240" height="280" alt="${p.name}" class="product-bag">
      </div>
      <div class="pt-5 px-1">
        <p class="text-[15px] tracking-[0.08em] uppercase text-muted mb-1.5">${p.cat.split(' · ').slice(0, 2).join(' · ')}</p>
        <h3 class="text-[32px] leading-none">${p.name}</h3>
        <p class="text-[18px] leading-snug text-body/70 mt-2 min-h-[48px]">${p.desc}</p>
        <div class="mt-4 flex items-center justify-between gap-3">
          ${p.sizes.length > 1 ? `<div class="size-toggle" role="group" aria-label="Pack size">
            <button type="button" data-size="1kg" class="is-on" aria-pressed="true">1 kg</button>
            <button type="button" data-size="3kg" aria-pressed="false">3 kg</button>
          </div>` : '<span class="text-[17px] text-muted">One size</span>'}
          <p class="price text-[28px]">${rupee(p.price[p.sizes[0]])}</p>
        </div>
        <button type="button" class="add-btn mt-4">Add to bowl <span aria-hidden="true">+</span></button>
      </div>
    </article>`).join('');

  $$('.product').forEach(card => {
    const p = byId(card.dataset.id);
    card.dataset.size = p.sizes[0];
    $$('.size-toggle button', card).forEach(b => b.addEventListener('click', () => {
      card.dataset.size = b.dataset.size;
      $$('.size-toggle button', card).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
      const pr = $('.price', card); pr.classList.remove('pop'); void pr.offsetWidth; pr.classList.add('pop');
      pr.textContent = rupee(p.price[b.dataset.size]);
    }));
    $('.heart', card).addEventListener('click', e => {
      const h = e.currentTarget, on = h.getAttribute('aria-pressed') !== 'true';
      h.setAttribute('aria-pressed', on);
      showToast(on ? `${p.name} saved to favourites` : `${p.name} removed from favourites`, 'heart');
    });
    $('.add-btn', card).addEventListener('click', e => {
      addToCart(p.id, card.dataset.size);
      flyToCart($('.product-bag', card));
    });
  });

  const rail = $('#productGrid'), railDots = $('#railDots');
  function buildDots() {
    const vis = $$('.product', rail).filter(c => !c.classList.contains('is-hidden'));
    railDots.innerHTML = vis.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('');
  }
  rail.addEventListener('scroll', () => {
    const vis = $$('.product', rail).filter(c => !c.classList.contains('is-hidden'));
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0, bd = Infinity; vis.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    $$('i', railDots).forEach((d, i) => d.classList.toggle('on', i === best));
  }, { passive: true });
  buildDots();
  $$('#rangeFilters .chip').forEach(c => c.addEventListener('click', () => {
    $$('#rangeFilters .chip').forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-pressed', x === c); });
    const f = c.dataset.filter;
    $$('.product').forEach(card => {
      const show = f === 'all' || card.dataset.tags.split(' ').includes(f);
      card.classList.toggle('is-hidden', !show);
    });
    rail.scrollTo({ left: 0 }); buildDots();
  }));

  // deep link from the home page: shop.html?f=cat pre-selects a filter
  { const f = new URLSearchParams(location.search).get('f'); const c = f && $(`#rangeFilters [data-filter="${f}"]`); c && c.click(); }

  /* Get Started plan → cart, and nav dropdown → range */
  const PLAN_TO_ID = { Mini: 'mini', Daily: 'daily', Special: 'special', Nature: 'nature' };
  cont.addEventListener('click', () => { if (chosen) addToCart(PLAN_TO_ID[chosen]); }, true);

  /* ============ Portion calculator ============ */
  const calc = { weight: 12, age: 'adult', activity: 'normal' };
  const AGE = { puppy: 2.5, adult: 1.6, senior: 1.3 }, ACT = { lazy: 0.85, normal: 1, zoomies: 1.3 };
  const KCAL_PER_G = 3.6;
  const weightEl = $('#dogWeight');
  function animateNum(el, to, suffix = '') {
    const from = Number(el.dataset.v || 0); el.dataset.v = to;
    if (reduce) { el.textContent = to + suffix; return; }
    const t0 = performance.now(), dur = 450;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e) + suffix; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function updateCalc() {
    const kcal = 70 * Math.pow(calc.weight, 0.75) * AGE[calc.age] * ACT[calc.activity];
    const grams = Math.round(kcal / KCAL_PER_G / 5) * 5;
    animateNum($('#gramsOut'), grams);
    $('#kcalOut').textContent = `≈ ${Math.round(kcal)} kcal · ${(grams / 100).toFixed(1)} cups`;
    const meals = calc.age === 'puppy' ? 3 : 2;
    $('#mealAm').textContent = Math.round(grams / meals) + ' g';
    $('#mealPm').textContent = Math.round(grams / meals) + ' g' + (meals === 3 ? ' ×2' : '');
    $('#weightOut').textContent = calc.weight + ' kg';
    const pct = (calc.weight - 1) / 59 * 100;
    weightEl.style.setProperty('--fill', pct + '%');
    const reco = calc.age === 'puppy' ? 'mini' : calc.age === 'senior' ? 'special' : calc.activity === 'zoomies' ? 'nature' : 'daily';
    const p = byId(reco);
    if ($('#recoName').textContent !== p.name) {
      const im = $('#recoImg'); im.classList.remove('pop'); void im.offsetWidth; im.classList.add('pop');
    }
    $('#recoName').textContent = p.name; $('#recoImg').src = p.img; $('#recoImg').alt = p.name + ' bag';
    $('#recoAdd').dataset.id = reco;
  }
  weightEl.addEventListener('input', () => { calc.weight = Number(weightEl.value); updateCalc(); });
  $$('.seg').forEach(g => $$('button', g).forEach(b => b.addEventListener('click', () => {
    calc[g.dataset.group] = b.dataset.v;
    $$('button', g).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    updateCalc();
  })));
  $('#dogName').addEventListener('input', e => {
    const n = e.target.value.trim() || 'your dog';
    $('#calcNameOut').textContent = n; $('#calcNameOut2').textContent = n;
  });
  $('#recoAdd').addEventListener('click', e => { addToCart(e.currentTarget.dataset.id); flyToCart($('#recoImg')); });
  updateCalc();

  /* ============ Ingredients ============ */
  const INGS = [
    { k: 'chicken', name: 'Chicken', tag: 'Lean protein', pct: 32, text: 'Builds strong muscles and keeps them active all day.', img: 'assets/images/ing-chicken.svg' },
    { k: 'salmon', name: 'Salmon', tag: 'Omega-3', pct: 12, text: 'Healthy fats for a soft, shiny coat and happy joints.', img: 'assets/images/ing-salmon.svg' },
    { k: 'pumpkin', name: 'Pumpkin', tag: 'Gentle fibre', pct: 10, text: 'Soothes tummies and keeps digestion nice and regular.', img: 'assets/images/ing-pumpkin.svg' },
    { k: 'carrot', name: 'Carrot', tag: 'Beta-carotene', pct: 8, text: 'Crunchy goodness that supports sharp eyes and healthy skin.', img: 'assets/images/ing-carrot.svg' },
    { k: 'peas', name: 'Peas', tag: 'Slow energy', pct: 8, text: 'Plant protein and steady energy for long walks.', img: 'assets/images/ing-peas.svg' },
    { k: 'berries', name: 'Blueberries', tag: 'Antioxidants', pct: 3, text: 'Rich in antioxidants that help older pets stay healthy.', img: 'assets/images/ing-berries.svg' },
  ];
  const ingWrap = $('#ingButtons');
  ingWrap.innerHTML = INGS.map((g, i) => {
    const a = (i / INGS.length) * Math.PI * 2 - Math.PI / 2, r = 42;
    return `<button type="button" role="tab" class="ing" data-i="${i}" aria-selected="${i === 0}" aria-label="${g.name}"
      style="left:${50 + Math.cos(a) * r}%;top:${50 + Math.sin(a) * r}%;animation-delay:${i * .4}s"><img src="${g.img}" alt=""></button>`;
  }).join('');
  function selectIng(i) {
    const g = INGS[i];
    $$('.ing', ingWrap).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    const panel = $('#ingPanel'); panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    $('#ingImg').src = g.img; $('#ingName').textContent = g.name; $('#ingTag').textContent = g.tag;
    $('#ingText').textContent = g.text; $('#ingPct').textContent = g.pct; $('#ingBar').style.width = Math.max(g.pct * 2.5, 8) + '%';
  }
  $$('.ing', ingWrap).forEach(b => {
    b.addEventListener('click', () => selectIng(Number(b.dataset.i)));
    b.addEventListener('mouseenter', () => selectIng(Number(b.dataset.i)));
  });
  selectIng(0);

  /* ===================== SHOP: storage, cart, product view, checkout, receipt ===================== */
  const PAGE = document.body.dataset.page || 'home';   // home | shop | product | cart | checkout
  const go = u => { location.href = u; };
  let cartCountNow = 0, updatePill = null;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ftg_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ftg_' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const DETAILS = {
    mini: { long: 'Tiny, crunchy bites sized for small mouths and growing pups, with extra calcium for strong bones and DHA for bright little brains.', ings: ['chicken', 'pumpkin', 'carrot', 'berries'], nut: { Protein: 28, Fat: 16, Fibre: 3, Moisture: 10 }, feed: [['1–3 kg', '35–70 g'], ['3–6 kg', '70–115 g'], ['6–10 kg', '115–165 g']] },
    daily: { long: 'A balanced, complete everyday meal made with real chicken and garden veggies. The bowl most dogs come back to, day after day.', ings: ['chicken', 'peas', 'carrot', 'pumpkin'], nut: { Protein: 26, Fat: 14, Fibre: 4, Moisture: 10 }, feed: [['5–10 kg', '95–160 g'], ['10–20 kg', '160–270 g'], ['20–35 kg', '270–400 g']] },
    special: { long: 'A short, single-protein recipe that is gentle on sensitive tummies and kind to older joints. Fewer ingredients, more comfort.', ings: ['salmon', 'pumpkin', 'peas'], nut: { Protein: 24, Fat: 12, Fibre: 5, Moisture: 10 }, feed: [['5–10 kg', '85–145 g'], ['10–20 kg', '145–245 g'], ['20–35 kg', '245–360 g']] },
    nature: { long: 'Grain-free and raw-inspired, packed with salmon and chicken for dogs who live for long walks and big adventures.', ings: ['salmon', 'chicken', 'berries', 'carrot'], nut: { Protein: 32, Fat: 18, Fibre: 3, Moisture: 9 }, feed: [['5–10 kg', '90–150 g'], ['10–20 kg', '150–255 g'], ['20–35 kg', '255–380 g']] },
    purr: { long: 'Soft, tasty chicken bites with taurine for bright eyes and a healthy heart. Made for cats who know exactly what they want for dinner.', ings: ['chicken', 'pumpkin', 'peas'], nut: { Protein: 34, Fat: 16, Fibre: 3, Moisture: 10 }, feed: [['2–3 kg', '35–45 g'], ['3–5 kg', '45–65 g'], ['5–7 kg', '65–85 g']] },
    salmon: { long: 'Omega-rich salmon recipe that keeps coats glossy and tummies calm. A favourite with fussy cats and indoor loungers.', ings: ['salmon', 'pumpkin', 'berries'], nut: { Protein: 36, Fat: 17, Fibre: 3, Moisture: 9 }, feed: [['2–3 kg', '35–45 g'], ['3–5 kg', '45–65 g'], ['5–7 kg', '65–85 g']] },
    meadow: { long: 'A fibre-rich mix of sweet hay and garden veggies for healthy digestion and strong teeth. Pair with fresh water and plenty of hay.', ings: ['carrot', 'peas'], nut: { Protein: 14, Fat: 3, Fibre: 24, Moisture: 10 }, feed: [['1–2 kg', '25–40 g'], ['2–3 kg', '40–60 g'], ['3–5 kg', '60–85 g']] },
    garden: { long: 'Small, gentle pellets made with garden veggies, ideal for daily nibbling. Added vitamin C keeps little ones thriving.', ings: ['carrot', 'pumpkin', 'peas', 'berries'], nut: { Protein: 16, Fat: 4, Fibre: 22, Moisture: 10 }, feed: [['1–2 kg', '25–40 g'], ['2–3 kg', '40–60 g'], ['3–5 kg', '60–85 g']] },
    collar: { long: 'A soft, padded collar that is gentle on fur and sturdy enough for everyday adventures. The little bell lets you know where they are.', feats: [['Padded lining', 'Soft on fur and skin'], ['Safety buckle', 'Releases under pressure'], ['Adjustable', 'Fits as they grow'], ['Little bell', 'Easy to keep track']], care: ['Wipe clean with a damp cloth.', 'Check the fit regularly: two fingers should slide under it.', 'Take it off at night if your pet sleeps in a crate.'] },
    bowl: { long: 'A heavy ceramic bowl with a non-slip base, so mealtime stays tidy. Smooth glaze is easy to clean and gentle on whiskers.', feats: [['Ceramic', 'Heavy, stays put'], ['Non-slip base', 'Fewer spills'], ['Dishwasher safe', 'Easy to clean'], ['Whisker friendly', 'Wide and shallow']], care: ['Wash after every meal.', 'Replace it if the glaze chips.', 'Fresh food and water, every day.'] },
    ball: { long: 'A tough, bouncy natural-rubber ball made for fetch, tug and long chewing sessions. Bright colour makes it easy to spot on the grass.', feats: [['Natural rubber', 'Tough and bouncy'], ['Bright colour', 'Easy to find'], ['Chew safe', 'No small parts'], ['Medium size', 'Fits most dogs']], care: ['Rinse with warm water after play.', 'Always supervise chewing.', 'Replace once it starts to crumble.'] },
    leash: { long: 'A comfortable everyday leash with a padded handle and a strong, smooth clip. Light enough for puppies and strong enough for big walks.', feats: [['1.5 m long', 'Good everyday length'], ['Padded handle', 'Comfy for you'], ['Strong clip', 'Secure and smooth'], ['Reflective stitch', 'Visible at dusk']], care: ['Hand wash and air dry.', 'Check the clip and stitching often.', 'Store it away from sunlight.'] },
    mouse: { long: 'A soft catnip-filled mouse that is just right for pouncing, kicking and cuddling. Perfect for solo play or a game together.', feats: [['Catnip filled', 'Irresistible to most cats'], ['Soft and light', 'Easy to carry'], ['Kicker size', 'Great for back legs'], ['Tail string', 'Fun to chase']], care: ['Store in a sealed bag to keep the catnip fresh.', 'Rotate toys every few days.', 'Retire it if the stitching comes loose.'] },
    bed: { long: 'A plush, round bed with a raised rim so your pet can curl up and feel safe. The soft inner cushion is made for the best naps.', feats: [['Raised rim', 'Feels safe and cosy'], ['Plush cushion', 'Soft all over'], ['Non-slip base', 'Stays in place'], ['Machine washable', 'Easy to freshen up']], care: ['Machine wash on a gentle cycle.', 'Shake out fur regularly.', 'Air dry completely before use.'] },
    feeder: { long: 'A wooden hay rack that keeps hay fresh, clean and off the floor. Hay is the heart of a rabbit diet, so keep it topped up.', feats: [['Solid wood', 'Sturdy and natural'], ['Keeps hay clean', 'Off the floor'], ['Wide slats', 'Easy to nibble'], ['Easy to refill', 'Open top']], care: ['Refill with fresh hay daily.', 'Wipe the wood with a damp cloth.', 'Replace it if the wood splinters.'] },
    willow: { long: 'A woven willow ball that is safe to chew and great for wearing down teeth. Lightweight, so it is also fun to toss and chase.', feats: [['Natural willow', 'Safe to chew'], ['Woven ball', 'Fun to toss'], ['Dental care', 'Wears teeth down'], ['Lightweight', 'Easy to carry']], care: ['Replace when it starts to break apart.', 'Keep it dry.', 'Offer a few different chew toys.'] },
  };
  const ING_BY_K = Object.fromEntries(INGS.map(g => [g.k, g]));
  const PROMOS = { WOOF15: { pct: 15, label: '15% off' }, PAWS10: { pct: 10, label: '10% off' } };
  const FREE_AT = 999, SHIP = 49;

  /* ---------- cart state ---------- */
  let cart = store.get('cart', []);              // [{id, size, qty}]
  let promo = store.get('promo', null);
  let orders = store.get('orders', []);
  const fab = $('#cartFab'), cartEl = $('#cart');
  const save = () => { store.set('cart', cart); store.set('promo', promo); };
  const findLine = (id, size) => cart.find(l => l.id === id && l.size === size);
  function totals() {
    const sub = cart.reduce((s, l) => s + byId(l.id).price[l.size] * l.qty, 0);
    const disc = promo ? Math.round(sub * PROMOS[promo].pct / 100) : 0;
    const ship = sub === 0 ? 0 : (sub - disc >= FREE_AT ? 0 : SHIP);
    return { sub, disc, ship, total: sub - disc + ship, count: cart.reduce((s, l) => s + l.qty, 0) };
  }
  function addToCart(id, size = '1kg', qty = 1, silent) {
    if (!byId(id).sizes.includes(size)) size = byId(id).sizes[0];
    const l = findLine(id, size);
    l ? (l.qty = Math.min(20, l.qty + qty)) : cart.push({ id, size, qty });
    save(); renderCart();
    if (!silent) showToast(`${byId(id).name}${size === 'one' ? '' : ` (${size.replace('kg', ' kg')})`} added to your bowl`, 'cart', { label: 'View bowl', fn: openCart });
    [fab, $('#pillCart'), ...$$('[data-open-cart]')].forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  }
  function removeLine(i) {
    const [gone] = cart.splice(i, 1); save(); renderCart();
    showToast(`${byId(gone.id).name} removed`, 'info', { label: 'Undo', fn: () => { cart.splice(i, 0, gone); save(); renderCart(); } });
  }

  const lineRow = (l, i) => {
    const p = byId(l.id);
    return `<li class="cart-line" data-i="${i}">
      <button type="button" class="cl-art" style="background:${p.bg}" data-view="${p.id}" aria-label="View ${p.name}"><img src="${p.img}" alt=""></button>
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <button type="button" class="text-[22px] leading-tight text-left hover:text-brand transition" data-view="${p.id}">${p.name}</button>
          <button type="button" class="cl-remove" data-remove aria-label="Remove ${p.name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></button>
        </div>
        <div class="mt-2 flex items-center justify-between gap-2">
          <div class="mini-toggle" role="group" aria-label="Pack size">
            ${p.sizes.length > 1 ? p.sizes.map(s => `<button type="button" data-size="${s}" class="${s === l.size ? 'is-on' : ''}" aria-pressed="${s === l.size}">${szTxt(s)}</button>`).join('') : '<span class="px-3 text-[16px] text-muted">One size</span>'}
          </div>
          <div class="stepper sm"><button type="button" data-d="-1" aria-label="One less">−</button><output>${l.qty}</output><button type="button" data-d="1" aria-label="One more">+</button></div>
        </div>
        <p class="text-right text-[19px] mt-1">${rupee(p.price[l.size] * l.qty)}</p>
      </div></li>`;
  };

  function renderCart() {
    const t = totals();
    $('#cartItems').innerHTML = cart.length ? cart.map(lineRow).join('') :
      `<li class="text-center py-10"><img src="assets/images/bowl.svg" alt="" class="w-44 mx-auto empty-bowl"><p class="text-[28px] mt-4">Your bowl is empty</p><p class="text-muted text-[19px]">Add something from the shop to get started.</p><a href="shop.html" data-cart-close class="btn-dark !h-12 mt-5">Browse food</a></li>`;
    $$('[data-cart-close]', $('#cartItems')).forEach(a => a.addEventListener('click', closeCart));
    // free shipping
    const left = Math.max(0, FREE_AT - (t.sub - t.disc)), pct = Math.min(100, (t.sub - t.disc) / FREE_AT * 100);
    $('#freeShipTxt').innerHTML = !t.count ? `Free delivery on orders over ${rupee(FREE_AT)}` : left ? `You’re <b class="text-brand font-normal">${rupee(left)}</b> away from free delivery` : 'Yay! Free delivery unlocked';
    $('#freeShipBar').style.width = pct + '%'; $('#freeShipIcon').style.left = pct + '%';
    $('#freeShip').classList.toggle('is-done', t.count && !left);
    // upsell
    const notIn = PRODUCTS.filter(p => !cart.some(l => l.id === p.id));
    const myPets = new Set(cart.flatMap(l => byId(l.id).pets)), cand = notIn.filter(x => x.pets.some(pt => myPets.has(pt)));
    const up = t.count && notIn.length ? (cand.find(x => x.kind === 'acc') || cand[0] || notIn[0]) : null;
    $('#upsell').innerHTML = up ? `<div class="upsell"><span class="cl-art !w-12 !h-12" style="background:${up.bg}"><img src="${up.img}" alt=""></span><div class="flex-1 min-w-0"><p class="text-[16px] text-muted leading-none">Pairs well with</p><p class="text-[20px] leading-tight truncate">${up.name} · ${rupee(up.price[up.sizes[0]])}</p></div><button type="button" class="btn-orange !h-9 !px-4 !text-[17px]" data-up="${up.id}">Add</button></div>` : '';
    // summary
    $('#sumSub').textContent = rupee(t.sub);
    $('#sumDiscRow').hidden = !t.disc; $('#sumDisc').textContent = '−' + rupee(t.disc); $('#sumCode').textContent = promo ? `(${promo})` : '';
    $('#sumShip').textContent = !t.count ? '—' : t.ship ? rupee(t.ship) : 'Free';
    $('#sumTotal').textContent = rupee(t.total);
    $('#checkout').disabled = !t.count;
    $('#checkout').innerHTML = t.count ? `Checkout · ${rupee(t.total)} <span aria-hidden="true">→</span>` : 'Checkout';
    $('#cartFoot').classList.toggle('is-empty', !t.count);
    $('#promoToggleTxt').textContent = promo ? `${promo} applied · ${PROMOS[promo].label}` : 'Have a promo code?';
    // badges
    $('#cartCount').textContent = t.count; $('#pillCount').textContent = t.count; $('#pillCount').classList.toggle('scale-0', !t.count);
    $('#cartSub').textContent = t.count ? `${t.count} ${t.count === 1 ? 'item' : 'items'} in your bowl` : 'Nothing here yet';
    $('#tabCount').textContent = t.count; $$('.cart-badge').forEach(b => { b.textContent = t.count; b.classList.toggle('scale-0', !t.count); });
    fab.classList.toggle('scale-0', !t.count);
    cartCountNow = t.count; updatePill && updatePill();
    renderOrders();
  }

  $('#cartItems').addEventListener('click', e => {
    const li = e.target.closest('.cart-line'); if (!li) return;
    const i = Number(li.dataset.i), l = cart[i];
    const v = e.target.closest('[data-view]'); if (v) return go('product.html?p=' + v.dataset.view);
    if (e.target.closest('[data-remove]')) return removeLine(i);
    const d = e.target.closest('[data-d]');
    if (d) { const q = l.qty + Number(d.dataset.d); if (q <= 0) return removeLine(i); l.qty = Math.min(20, q); save(); renderCart(); return; }
    const sz = e.target.closest('[data-size]');
    if (sz && sz.dataset.size !== l.size) {
      const other = findLine(l.id, sz.dataset.size);
      if (other) { other.qty += l.qty; cart.splice(i, 1); } else l.size = sz.dataset.size;
      save(); renderCart();
    }
  });
  $('#upsell').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (b) addToCart(b.dataset.up, '1kg', 1, true); });

  /* promo */
  function applyPromo(code) {
    code = (code || '').trim().toUpperCase();
    const msg = $('#promoMsg');
    if (!code) return;
    if (PROMOS[code]) { promo = code; save(); renderCart(); msg.innerHTML = `<span class="promo-chip">${code} · ${PROMOS[code].label}<button type="button" aria-label="Remove code" data-unpromo>×</button></span>`; $('#promoInput').value = ''; if (!$('#promoBox').hidden) setTimeout(() => setPromoOpen(false), 900); }
    else { msg.innerHTML = '<span class="text-[#C2412D]">That code is not valid. Try WOOF15.</span>'; $('#promoInput').classList.add('shake'); setTimeout(() => $('#promoInput').classList.remove('shake'), 450); }
  }
  $('#promoForm').addEventListener('submit', e => { e.preventDefault(); applyPromo($('#promoInput').value); });
  const promoToggle = $('#promoToggle');
  function setPromoOpen(open) { $('#promoBox').hidden = !open; promoToggle.setAttribute('aria-expanded', open); if (open) setTimeout(() => $('#promoInput').focus(), 30); }
  promoToggle.addEventListener('click', () => setPromoOpen($('#promoBox').hidden));
  $('#promoMsg').addEventListener('click', e => {
    if (e.target.closest('[data-code]')) applyPromo(e.target.closest('[data-code]').dataset.code);
    if (e.target.closest('[data-unpromo]')) { promo = null; save(); renderCart(); $('#promoMsg').innerHTML = 'Code removed. Try <button type="button" class="underline decoration-dotted hover:text-brand" data-code="WOOF15">WOOF15</button> for 15% off'; }
  });
  if (promo) applyPromo(promo);

  /* cart tabs */
  function cartView(v) {
    $$('[data-cview]').forEach(b => b.setAttribute('aria-selected', b.dataset.cview === v));
    $('#cviewBowl').hidden = v !== 'bowl'; $('#cviewOrders').hidden = v !== 'orders';
  }
  $$('[data-cview]').forEach(b => b.addEventListener('click', () => cartView(b.dataset.cview)));
  function renderOrders() {
    $('#tabOrders').textContent = orders.length;
    $('#ordersList').innerHTML = orders.length ? orders.map((o, i) => `
      <li><button type="button" class="order-row" data-order="${i}">
        <span class="flex -space-x-3">${o.items.slice(0, 3).map(it => `<span class="cl-art !w-11 !h-11 ring-2 ring-white" style="background:${byId(it.id).bg}"><img src="${byId(it.id).img}" alt=""></span>`).join('')}</span>
        <span class="flex-1 min-w-0 text-left"><span class="block text-[20px] leading-tight">${o.no}</span><span class="block text-muted text-[16px]">${new Date(o.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · ${o.items.reduce((s, it) => s + it.qty, 0)} items</span></span>
        <span class="text-right"><span class="block text-[20px]">${rupee(o.total)}</span><span class="status-chip">${new Date(o.deliver) > new Date() ? 'On its way' : 'Delivered'}</span></span>
      </button></li>`).join('') :
      `<li class="text-center py-14"><img src="assets/images/step3.svg" alt="" class="w-36 mx-auto"><p class="text-[26px] mt-3">No orders yet</p><p class="text-muted text-[18px]">Your receipts will show up here.</p></li>`;
  }
  $('#ordersList').addEventListener('click', e => { const b = e.target.closest('[data-order]'); if (b) go('checkout.html?order=' + b.dataset.order); });

  /* ---------- generic layer manager (focus trap, Esc, scroll lock) ---------- */
  const layers = [];
  function openLayer(el) {
    if (layers.includes(el)) return;
    el._last = document.activeElement; layers.push(el);
    el.classList.add('is-open'); document.documentElement.classList.add('locked');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    setTimeout(() => el.focus({ preventScroll: true }), 60);
  }
  function closeLayer(el) {
    const i = layers.indexOf(el); if (i < 0) return;
    layers.splice(i, 1); el.classList.remove('is-open');
    if (!layers.length) document.documentElement.classList.remove('locked');
    el._last && el._last.focus && el._last.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', e => {
    const top = layers[layers.length - 1]; if (!top) return;
    if (e.key === 'Escape') { e.stopPropagation(); top === $('#pview') ? closeProduct() : top === $('#checkoutView') ? coBackFn() : top === $('#receiptView') ? closeReceipt() : top === cartEl ? closeCart() : closeLayer(top); }
    if (e.key === 'Tab') {
      const f = [...top.querySelectorAll('button:not([disabled]), [href], input, select, textarea')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  }, true);

  function openCart() { if (PAGE !== 'cart') return go('cart.html'); cartView('bowl'); toast.classList.add('opacity-0', 'translate-y-4'); toast.classList.remove('has-action'); openLayer(cartEl); }
  function closeCart() { PAGE === 'cart' ? go('shop.html') : closeLayer(cartEl); }
  fab.addEventListener('click', openCart);
  $('#pillCart').addEventListener('click', openCart);
  document.addEventListener('click', e => { if (e.target.closest('[data-open-cart]')) openCart(); });
  $$('[data-cart-close]', cartEl).forEach(b => b.addEventListener('click', closeCart));

  function flyToCart(img) {
    if (reduce || !img) return;
    const target = [$('#pview.is-open [data-open-cart]'), isDesktop() ? $('#pillCart') : fab].find(Boolean);
    const r = img.getBoundingClientRect(), f = target.getBoundingClientRect();
    const clone = img.cloneNode(); clone.className = 'fly'; clone.alt = '';
    Object.assign(clone.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(clone);
    requestAnimationFrame(() => {
      const tx = f.left + f.width / 2 - (r.left + r.width / 2), ty = f.top + f.height / 2 - (r.top + r.height / 2);
      clone.style.transform = `translate(${tx}px, ${ty}px) scale(.12) rotate(20deg)`; clone.style.opacity = '.4';
    });
    setTimeout(() => clone.remove(), 750);
  }

  /* ---------- product view ---------- */
  const pv = $('#pview');
  let pvState = { id: null, size: '1kg', qty: 1, img: 0, tab: 'ing' };
  const isAcc = id => byId(id).kind === 'acc';
  $$('.product').forEach(card => {
    const id = card.dataset.id, art = $('.product-art', card);
    art.insertAdjacentHTML('beforeend', '<span class="quick">View details</span>');
    art.style.cursor = 'pointer';
    art.addEventListener('click', e => { if (!e.target.closest('.heart')) openProduct(id, card.dataset.size); });
    const h = $('h3', card); h.classList.add('cursor-pointer', 'hover:text-brand', 'transition'); h.tabIndex = 0; h.setAttribute('role', 'link');
    h.addEventListener('click', () => openProduct(id, card.dataset.size));
    h.addEventListener('keydown', e => { if (e.key === 'Enter') openProduct(id, card.dataset.size); });
  });
  function openProduct(id, size) { go('product.html?p=' + id + (size ? '&s=' + size : '')); }
  function renderProduct(id, size) {
    const p = byId(id), d = DETAILS[id], acc = p.kind === 'acc';
    pvState = { id, size: size && p.sizes.includes(size) ? size : p.sizes[0], qty: 1, img: 0, tab: acc && pvState.tab === 'nut' ? 'ing' : (pvState.tab || 'ing') };
    const TL = acc ? ['Features', 'Care', ''] : ['Ingredients', 'Feeding guide', 'Nutrition'];
    $$('[data-ptab]', pv).forEach((b, i) => { b.textContent = TL[i]; b.hidden = !TL[i]; });
    $('#pvSizes').closest('fieldset').hidden = acc;
    $('#pvArt').style.background = p.bg;
    $('#pvBadge').textContent = p.badge || ''; $('#pvBadge').hidden = !p.badge;
    $('#pvTags').textContent = p.cat;
    $('#pvName').textContent = p.name; $('#pvDesc').textContent = d.long;
    const imgs = acc ? [[p.img, p.name]] : [[p.img, p.name + ' bag'], ['assets/images/bowl.svg', 'A full bowl of ' + p.name], [ING_BY_K[d.ings[0]].img, ING_BY_K[d.ings[0]].name]];
    $('#pvThumbs').hidden = imgs.length < 2;
    $('#pvThumbs').innerHTML = imgs.map(([src, alt], i) => `<button type="button" role="tab" class="thumb" style="background:${p.bg}" aria-selected="${i === 0}" data-img="${i}" aria-label="${alt}"><img src="${src}" alt=""></button>`).join('');
    $$('.thumb', pv).forEach(t => t.addEventListener('click', () => {
      const [src, alt] = imgs[t.dataset.img];
      $$('.thumb', pv).forEach(x => x.setAttribute('aria-selected', x === t));
      const im = $('#pvImg'); im.classList.remove('pop'); void im.offsetWidth; im.classList.add('pop'); im.src = src; im.alt = alt;
    }));
    $('#pvImg').src = imgs[0][0]; $('#pvImg').alt = imgs[0][1];
    $('#pvSizes').innerHTML = acc ? '' : ['1kg', '3kg'].map(s => {
      const save3 = Math.round((1 - p.price['3kg'] / (p.price['1kg'] * 3)) * 100);
      return `<button type="button" class="size-card" data-s="${s}" aria-pressed="false"><b>${s.replace('kg', ' kg')}</b><span>${rupee(p.price[s])}</span>${s === '3kg' ? `<em>Save ${save3}%</em>` : '<em class="!bg-transparent !text-muted">Try it out</em>'}</button>`;
    }).join('');
    $$('.size-card', pv).forEach(b => b.addEventListener('click', () => { pvState.size = b.dataset.s; pvUpdate(); }));
    $('#pvMore').innerHTML = PRODUCTS.filter(x => x.id !== id && x.pets.some(pt => p.pets.includes(pt))).slice(0, 4).map(x => `
      <button type="button" class="more-card" data-more="${x.id}"><span class="more-art" style="background:${x.bg}"><img src="${x.img}" alt=""></span><span class="text-left"><span class="block text-[24px] leading-tight">${x.name}</span><span class="block text-muted text-[18px]">from ${rupee(x.price[x.sizes[0]])}</span></span></button>`).join('');
    $$('[data-more]', pv).forEach(b => b.addEventListener('click', () => openProduct(b.dataset.more)));
    pvTab(pvState.tab); pvUpdate();
    pv.scrollTop = 0; pvBarCheck();
  }
  function pvUpdate() {
    const p = byId(pvState.id);
    $$('.size-card', pv).forEach(b => { const on = b.dataset.s === pvState.size; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    const price = p.price[pvState.size] * pvState.qty;
    const pr = $('#pvPrice'); pr.textContent = rupee(price); pr.classList.remove('pop'); void pr.offsetWidth; pr.classList.add('pop');
    $('#pvPerKg').textContent = p.kind === 'acc' ? '' : `${rupee(Math.round(p.price[pvState.size] / parseInt(pvState.size)))} / kg`;
    $('#pvQty').textContent = pvState.qty;
    $('#pvMinus').disabled = pvState.qty <= 1;
    $('#pvAdd').textContent = `Add to bowl · ${rupee(price)}`;
    $('#pvBarName').textContent = `${p.name} · ${szTxt(pvState.size)} × ${pvState.qty}`; $('#pvBarPrice').textContent = rupee(price);
  }
  function pvTab(t) {
    pvState.tab = t;
    $$('[data-ptab]', pv).forEach(b => b.setAttribute('aria-selected', b.dataset.ptab === t));
    const d = DETAILS[pvState.id], body = $('#pvTabBody');
    if (isAcc(pvState.id)) {
      if (t === 'ing') body.innerHTML = `<ul class="grid sm:grid-cols-2 gap-3">${d.feats.map(f => `<li class="ing-chip !rounded-2xl"><span><b>${f[0]}</b><small>${f[1]}</small></span></li>`).join('')}</ul>`;
      else body.innerHTML = `<ul class="space-y-2 text-[19px] text-body/80 list-disc pl-5">${d.care.map(c => `<li>${c}</li>`).join('')}</ul>`;
      body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
      return;
    }
    if (t === 'ing') body.innerHTML = `<div class="flex flex-wrap gap-3">${d.ings.map(k => { const g = ING_BY_K[k]; return `<span class="ing-chip"><img src="${g.img}" alt=""><span><b>${g.name}</b><small>${g.tag}</small></span></span>`; }).join('')}</div><p class="text-[18px] text-body/70 mt-4">Plus vitamins and minerals. No fillers, no artificial colours, flavours or preservatives.</p>`;
    if (t === 'feed') body.innerHTML = `<table class="feed-table"><thead><tr><th>Dog’s weight</th><th>Per day</th></tr></thead><tbody>${d.feed.map(([w, g]) => `<tr><td>${w}</td><td>${g}</td></tr>`).join('')}</tbody></table><p class="text-[17px] text-muted mt-3">Split into two meals.${byId(pvState.id).pets.includes('dog') ? ' Use the <a href="#calculator" class="underline hover:text-brand" data-close-pv>portion calculator</a> for a closer guide.' : ''}</p>`;
    if (t === 'nut') body.innerHTML = `<div class="space-y-3 max-w-[460px]">${Object.entries(d.nut).map(([k, v]) => `<div><div class="flex justify-between text-[19px]"><span>${k}</span><span>${v}%</span></div><div class="h-2.5 rounded-full bg-[#EEF1F4] mt-1 overflow-hidden"><div class="nut-bar h-full rounded-full" style="--w:${v * 2.5}%"></div></div></div>`).join('')}</div>`;
    body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
    const cl = $('[data-close-pv]', body); cl && cl.addEventListener('click', e => { e.preventDefault(); go('index.html#calculator'); });
  }
  $$('[data-ptab]', pv).forEach(b => b.addEventListener('click', () => pvTab(b.dataset.ptab)));
  $('#pvMinus').addEventListener('click', () => { pvState.qty = Math.max(1, pvState.qty - 1); pvUpdate(); });
  $('#pvPlus').addEventListener('click', () => { pvState.qty = Math.min(20, pvState.qty + 1); pvUpdate(); });
  $('#pvAdd').addEventListener('click', () => { addToCart(pvState.id, pvState.size, pvState.qty); flyToCart($('#pvImg')); });
  $('#pvBuy').addEventListener('click', () => { addToCart(pvState.id, pvState.size, pvState.qty, true); openCheckout(); });
  function closeProduct() { go('shop.html'); }
  $('#pvBack').addEventListener('click', closeProduct);
  $('#pvBarAdd').addEventListener('click', () => { addToCart(pvState.id, pvState.size, pvState.qty); });
  function pvBarCheck() {
    const r = $('#pvAdd').getBoundingClientRect();
    const show = pv.classList.contains('is-open') && r.bottom < 76;
    const bar = $('#pvBar');
    if (bar.classList.contains('is-shown') !== show) { bar.classList.toggle('is-shown', show); bar.setAttribute('aria-hidden', !show); $('#pvBarAdd').tabIndex = show ? 0 : -1; }
  }
  pv.addEventListener('scroll', pvBarCheck, { passive: true });
  /* ---------- checkout ---------- */
  const co = $('#checkoutView');
  let coStep = 1, coData = Object.assign({ slot: 'Morning · 8–12', date: null, pay: 'upi' }, store.get('details', {}));
  const DAY = 864e5;
  const dates = [1, 2, 3, 4].map(n => new Date(Date.now() + n * DAY));
  $('#coDates').innerHTML = dates.map((d, i) => `<button type="button" role="radio" class="pick ${i === 0 ? 'is-on' : ''}" aria-checked="${i === 0}" data-date="${d.toISOString()}"><b>${d.toLocaleDateString('en-IN', { weekday: 'short' })}</b><small>${i === 0 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</small></button>`).join('');
  coData.date = dates[0].toISOString();
  const pickGroup = (wrap, attr, key) => wrap.addEventListener('click', e => {
    const b = e.target.closest('.pick'); if (!b) return;
    $$('.pick', wrap).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    coData[key] = b.dataset[attr];
  });
  pickGroup($('#coDates'), 'date', 'date'); pickGroup($('#coSlots'), 'slot', 'slot');
  const f1 = $('#coStep1'), f2 = $('#coStep2');
  ['name', 'phone', 'email', 'address', 'city', 'pin'].forEach(k => { if (coData[k]) f1.elements[k].value = coData[k]; });

  // input helpers
  f1.elements.phone.addEventListener('input', e => { const v = e.target.value.replace(/\D/g, '').slice(0, 10); e.target.value = v.length > 5 ? v.slice(0, 5) + ' ' + v.slice(5) : v; });
  f1.elements.pin.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
    const pin = e.target.value, city = f1.elements.city;
    if (pin.length !== 6 || city.value.trim()) return;
    // optional nicety: fills city from India Post; silently does nothing if offline/blocked
    fetch('https://api.postalpincode.in/pincode/' + pin, { signal: AbortSignal.timeout(4000) })
      .then(r => r.json())
      .then(d => { const o = d && d[0] && d[0].PostOffice && d[0].PostOffice[0]; if (o && f1.elements.pin.value === pin && !city.value.trim()) { city.value = o.District; setErr(city, ''); } })
      .catch(() => {});
  });
  const cnum = f2.elements.cnum, cexp = f2.elements.cexp, cname = f2.elements.cname, ccvv = f2.elements.ccvv;
  cnum.addEventListener('input', () => { const v = cnum.value.replace(/\D/g, '').slice(0, 16); cnum.value = v.replace(/(.{4})/g, '$1 ').trim(); $('#ccNum').textContent = (v + '•'.repeat(16 - v.length)).replace(/(.{4})/g, '$1 ').trim(); });
  cexp.addEventListener('input', () => { let v = cexp.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); cexp.value = v; $('#ccExp').textContent = v || 'MM/YY'; });
  cname.addEventListener('input', () => { $('#ccName').textContent = cname.value || 'Your name'; });
  ccvv.addEventListener('input', () => { ccvv.value = ccvv.value.replace(/\D/g, '').slice(0, 4); });
  ccvv.addEventListener('focus', () => $('#ccard').classList.add('flip'));
  ccvv.addEventListener('blur', () => $('#ccard').classList.remove('flip'));

  function setErr(input, msg) {
    const wrap = input.closest('.fl'); if (!wrap) return;
    let e = wrap.querySelector('.err'); if (!e) { e = document.createElement('small'); e.className = 'err'; wrap.appendChild(e); }
    e.textContent = msg || ''; input.classList.toggle('is-bad', !!msg); input.setAttribute('aria-invalid', !!msg);
  }
  const RULES = {
    name: v => v.trim().length >= 2 || 'Please add your name',
    phone: v => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '')) || 'Enter a 10-digit mobile number',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'That email looks a little off',
    address: v => v.trim().length >= 6 || 'Add your flat and street',
    city: v => v.trim().length >= 2 || 'Which city?',
    pin: v => /^\d{6}$/.test(v) || 'Pincodes have 6 digits',
    upi: v => /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(v.trim()) || 'Try something like name@bank',
    cnum: v => v.replace(/\D/g, '').length === 16 || 'Card numbers have 16 digits',
    cname: v => v.trim().length >= 2 || 'Name as on card',
    cexp: v => { const m = v.match(/^(\d{2})\/(\d{2})$/); if (!m || +m[1] < 1 || +m[1] > 12) return 'Use MM/YY'; const exp = new Date(2000 + +m[2], +m[1]); return exp > new Date() || 'This card has expired'; },
    ccvv: v => /^\d{3,4}$/.test(v) || '3 or 4 digits',
  };
  function validate(form, names) {
    let first = null;
    names.forEach(n => { const el = form.elements[n], r = RULES[n](el.value); setErr(el, r === true ? '' : r); if (r !== true && !first) first = el; });
    if (first) { first.focus(); first.classList.add('shake'); setTimeout(() => first.classList.remove('shake'), 450); }
    return !first;
  }
  [f1, f2].forEach(f => f.addEventListener('focusout', e => { const el = e.target, rule = RULES[el.name]; if (rule && el.value.trim()) { const r = rule(el.value); setErr(el, r === true ? '' : r); } }));
  [f1, f2].forEach(f => f.addEventListener('input', e => { if (e.target.classList.contains('is-bad') && RULES[e.target.name]) { const r = RULES[e.target.name](e.target.value); if (r === true) setErr(e.target, ''); } }));

  function goStep(n) {
    coStep = n;
    [1, 2, 3].forEach(i => { $('#coStep' + i).hidden = i !== n; });
    $$('.co-steps li').forEach(li => { const s = +li.dataset.step; li.classList.toggle('is-on', s === n); li.classList.toggle('is-done', s < n); });
    $('#coBackTxt').textContent = n === 1 ? 'Back to bowl' : 'Back';
    const st = $('#coStep' + n); st.classList.remove('swap'); void st.offsetWidth; st.classList.add('swap');
    co.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    if (n === 3) renderReview();
  }
  f1.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(f1, ['name', 'phone', 'email', 'address', 'city', 'pin'])) return;
    ['name', 'phone', 'email', 'address', 'city', 'pin'].forEach(k => coData[k] = f1.elements[k].value.trim());
    if (f1.elements.save.checked) store.set('details', { name: coData.name, phone: coData.phone, email: coData.email, address: coData.address, city: coData.city, pin: coData.pin });
    goStep(2);
  });
  $('#payMethods').addEventListener('click', e => {
    const b = e.target.closest('.pay'); if (!b) return;
    coData.pay = b.dataset.pay;
    $$('.pay', f2).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    $$('[data-paypanel]', f2).forEach(pn => pn.hidden = pn.dataset.paypanel !== coData.pay);
  });
  $('#upiChips').addEventListener('click', e => {
    const b = e.target.closest('[data-sfx]'); if (!b) return;
    const i = f2.elements.upi; i.value = (i.value.split('@')[0] || '') + b.dataset.sfx; i.focus(); setErr(i, '');
  });
  f2.addEventListener('submit', e => {
    e.preventDefault();
    const need = { upi: ['upi'], card: ['cnum', 'cname', 'cexp', 'ccvv'], cod: [] }[coData.pay];
    if (!validate(f2, need)) return;
    coData.payLabel = coData.pay === 'upi' ? 'UPI · ' + f2.elements.upi.value.trim() : coData.pay === 'card' ? 'Card •••• ' + cnum.value.replace(/\D/g, '').slice(-4) : 'Cash on delivery';
    goStep(3);
  });
  const fmtDay = iso => new Date(iso).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
  function renderReview() {
    const t = totals();
    const IC = {
      pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
      cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
      card: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6 15h4"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5 8-5s6.5 1 8 5"/>',
    };
    const box = (icon, label, val, step) => `<div class="review-box"><span class="rb-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[icon]}</svg></span><div class="min-w-0 flex-1"><div class="flex justify-between items-center gap-2"><span class="text-muted text-[15px] uppercase tracking-[0.08em]">${label}</span><button type="button" class="text-[17px] underline decoration-dotted hover:text-brand" data-goto="${step}">Edit</button></div><p class="text-[20px] leading-snug mt-1 break-words">${val}</p></div></div>`;
    $('#coReview').innerHTML =
      box('pin', 'Deliver to', `${coData.name}<br><span class="text-ink/70">${coData.address}, ${coData.city} ${coData.pin}</span>`, 1) +
      box('cal', 'Arriving', `${fmtDay(coData.date)}<br><span class="text-ink/70">${coData.slot}</span>`, 1) +
      box('card', 'Paying with', coData.payLabel, 2) +
      box('user', 'Contact', `+91 ${coData.phone}<br><span class="text-ink/70">${coData.email}</span>`, 1);
    $$('[data-goto]', $('#coReview')).forEach(b => b.addEventListener('click', () => goStep(+b.dataset.goto)));
    $('#coReviewItems').innerHTML = cart.map(l => { const p = byId(l.id); return `<li class="flex items-center gap-3"><span class="cl-art !w-12 !h-12" style="background:${p.bg}"><img src="${p.img}" alt=""></span><span class="flex-1 min-w-0"><span class="block text-[20px] leading-tight">${p.name}</span><span class="block text-muted text-[16px]">${szTxt(l.size)} × ${l.qty}</span></span><span class="text-[20px]">${rupee(p.price[l.size] * l.qty)}</span></li>`; }).join('');
    $('#coPayTotal').textContent = rupee(t.total);
    $('#coPayNote').textContent = t.ship ? `Includes ${rupee(t.ship)} delivery` : 'Free delivery unlocked';
    $('#payBtn').textContent = coData.pay === 'cod' ? `Place order · ${rupee(t.total)}` : `Pay ${rupee(t.total)}`;
  }
  function renderCoSummary() {
    const t = totals();
    $('#coItems').innerHTML = cart.map(l => { const p = byId(l.id); return `<li class="flex items-center gap-3"><span class="cl-art !w-14 !h-14 relative" style="background:${p.bg}"><img src="${p.img}" alt=""><b class="qty-dot">${l.qty}</b></span><span class="flex-1 min-w-0"><span class="block text-[20px] leading-tight">${p.name}</span><span class="block text-muted text-[16px]">${szTxt(l.size)}</span></span><span class="text-[19px]">${rupee(p.price[l.size] * l.qty)}</span></li>`; }).join('');
    $('#coSub').textContent = rupee(t.sub); $('#coDiscRow').hidden = !t.disc; $('#coDisc').textContent = `−${rupee(t.disc)}`;
    $('#coShip').textContent = t.ship ? rupee(t.ship) : 'Free'; $('#coTotal').textContent = rupee(t.total);
    $('#coSumTotal').textContent = rupee(t.total);
    $('#coSumPanel').innerHTML = `<ul class="mt-4 space-y-3">${$('#coItems').innerHTML}</ul>` + $('#coAside dl').outerHTML;
  }
  function openCheckout() {
    if (!cart.length) return;
    if (PAGE !== 'checkout') return go('checkout.html');
    renderCoSummary(); goStep(1); openLayer(co);
  }
  $('#coSumToggle').addEventListener('click', () => {
    const open = $('#coSumPanel').hidden;
    $('#coSumPanel').hidden = !open; $('#coSumToggle').setAttribute('aria-expanded', open);
    $('#coSumLbl').textContent = open ? 'Hide order summary' : 'Show order summary';
    $('.co-chev').style.transform = open ? 'rotate(180deg)' : '';
  });
  function coBackFn() { if (coStep > 1) goStep(coStep - 1); else go('cart.html'); }
  $('#coBack').addEventListener('click', coBackFn);
  $('#checkout').addEventListener('click', openCheckout);

  $('#payBtn').addEventListener('click', () => {
    const proc = $('#processing'), txt = $('#procTxt');
    proc.classList.remove('hidden'); proc.classList.add('grid');
    txt.textContent = coData.pay === 'cod' ? 'Placing your order…' : 'Fetching your payment…';
    setTimeout(() => { txt.textContent = 'Packing your bowl…'; }, reduce ? 0 : 900);
    setTimeout(() => {
      const t = totals(), now = new Date();
      const order = {
        no: `FTG-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
        at: now.toISOString(), deliver: coData.date, slot: coData.slot, pay: coData.pay, payLabel: coData.payLabel,
        name: coData.name, address: `${coData.address}, ${coData.city} ${coData.pin}`,
        items: cart.map(l => ({ ...l })), promo, ...t,
      };
      orders.unshift(order); orders = orders.slice(0, 20); store.set('orders', orders);
      cart = []; promo = null; save(); renderCart();
      $('#promoMsg').innerHTML = 'Try <button type="button" class="underline decoration-dotted hover:text-brand" data-code="WOOF15">WOOF15</button> for 15% off';
      proc.classList.add('hidden'); proc.classList.remove('grid');
      closeLayer(co);
      showReceipt(order, true);
    }, reduce ? 300 : 1900);
  });

  /* ---------- receipt ---------- */
  const rv = $('#receiptView');
  let rcOrder = null;
  function showReceipt(o, fresh) {
    rcOrder = o;
    const row = (k, v) => `<div class="flex justify-between gap-4"><dt class="text-muted">${k}</dt><dd class="text-right">${v}</dd></div>`;
    $('#rcMeta').innerHTML = row('Order', o.no) + row('Date', new Date(o.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })) + row('For', o.name) + row('Paid via', o.payLabel);
    $('#rcItems').innerHTML = o.items.map(l => { const p = byId(l.id); return `<li class="flex justify-between gap-3 text-[18px]"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle" style="background:${p.bg};box-shadow:inset 0 0 0 2px rgba(27,34,48,.15)"></span>${p.name} <span class="text-muted">${szTxt(l.size)} × ${l.qty}</span></span><span>${rupee(p.price[l.size] * l.qty)}</span></li>`; }).join('');
    $('#rcTotals').innerHTML = row('Subtotal', rupee(o.sub)) + (o.disc ? row(`Discount (${o.promo})`, '−' + rupee(o.disc)) : '') + row('Delivery', o.ship ? rupee(o.ship) : 'Free') +
      `<div class="flex justify-between text-[28px] pt-2"><dt>Total</dt><dd>${rupee(o.total)}</dd></div>`;
    const stamp = $('#rcStamp'); stamp.classList.toggle('cod', o.pay === 'cod'); $('span', stamp).textContent = o.pay === 'cod' ? 'PAY ON DELIVERY' : 'PAID';
    $('#rcArrive').innerHTML = `Arriving <b class="font-normal text-brand">${fmtDay(o.deliver)}</b><br><span class="text-muted">${o.slot}</span>`;
    $('#rcNo2').textContent = o.no;
    $('#rcArriveBig').textContent = fmtDay(o.deliver); $('#rcSlotBig').textContent = o.slot; $('#rcAddr').textContent = `Delivering to ${o.name}, ${o.address}`;
    const daysLeft = (new Date(o.deliver) - Date.now()) / 864e5, stage = daysLeft <= 0 ? 4 : (Date.now() - new Date(o.at)) > 36e5 ? 2 : 1;
    $$('#rcTrack li').forEach((li, i) => { li.classList.toggle('is-done', i < stage); li.classList.toggle('is-now', i === stage - 1); });
    // barcode from order number
    let seed = [...o.no].reduce((s, c) => s * 31 + c.charCodeAt(0) >>> 0, 7);
    $('#rcBarcode').innerHTML = Array.from({ length: 46 }, () => { seed = (seed * 1103515245 + 12345) >>> 0; return `<i style="width:${1 + (seed % 3)}px"></i>`; }).join('');
    $('#rcTitle').textContent = fresh ? 'Order placed!' : 'Your receipt';
    rv.classList.toggle('fresh', !!fresh);
    rv.classList.remove('printing'); void rv.offsetWidth; rv.classList.add('printing');
    openLayer(rv); rv.scrollTop = 0;
  }
  function closeReceipt() { go('shop.html'); }
  $('#rcDone').addEventListener('click', () => { closeReceipt(); });
  $('#rcPrint').addEventListener('click', () => window.print());
  $('#rcCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(rcOrder.no); showToast('Order number copied', 'check'); }
    catch (e) { showToast(rcOrder.no, 'info'); }
  });
  function confettiBurst() {
    if (reduce) return;
    const colors = ['#2A8C5F', '#F4DCA2', '#A6E39A', '#1268E3', '#fff', '#DCD6EE'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('span'); c.className = 'confetti-fall';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.6 + 's'; c.style.animationDuration = 2 + Math.random() * 1.6 + 's';
      c.style.setProperty('--x', (Math.random() * 200 - 100) + 'px'); c.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
      c.style.borderRadius = i % 3 ? '2px' : '50%';
      document.body.appendChild(c); c.addEventListener('animationend', () => c.remove());
    }
  }

  renderCart();

  /* ---------- per-page bootstrap: cart / product / checkout are full pages ---------- */
  {
    const qs = new URLSearchParams(location.search);
    if (PAGE === 'cart') openCart();
    else if (PAGE === 'product') {
      const id = qs.get('p');
      if (id && byId(id) && DETAILS[id]) { renderProduct(id, qs.get('s')); openLayer(pv); document.title = byId(id).name + ' — Feeds the Good'; }
      else go('shop.html');
    } else if (PAGE === 'checkout') {
      const o = orders[Number(qs.get('order'))];
      if (qs.has('order') && o) showReceipt(o, false);
      else if (cart.length) openCheckout();
      else go('cart.html');
    }
  }

  /* ============ About page: timeline, counters, values, tasters ============ */
  if (PAGE === 'about') {
    /* pinned story: the card holds still while chapters change */
    const st = $('#storyStage'), track = $('.st-track', st), slides = $$('.st-slide', st), stCard = $('#stCard');
    const n = slides.length, snaps = $$('.st-snap', st);
    $('#stDots').innerHTML = slides.map((_, i) => `<button type="button" role="tab" aria-label="Chapter ${i + 1}"></button>`).join('');
    const dots = $$('#stDots button');
    const stOK = () => !reduce && innerHeight >= 480;
    let stIdx = -1;
    const stScroll = () => {
      if (!st.classList.contains('pin-on')) return;
      const r = track.getBoundingClientRect(), total = track.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const i = Math.min(n - 1, Math.floor(p * n));
      $('#stBar').style.width = (p * 100) + '%';
      if (i === stIdx) return; stIdx = i;
      slides.forEach((sl, k) => { sl.classList.toggle('is-active', k === i); sl.classList.toggle('is-past', k < i); sl.setAttribute('aria-hidden', k !== i); });
      dots.forEach((d, k) => d.setAttribute('aria-selected', k === i));
      stCard.style.backgroundColor = slides[i].dataset.bg;
      $('#stCount').textContent = `${i + 1} / ${n}`;
    };
    const stSet = () => {
      const on = stOK(); st.classList.toggle('pin-on', on);
      const step = (track.offsetHeight - innerHeight) / n;
      snaps.forEach((sn, k) => { sn.style.top = (k * step + step * 0.35) + 'px'; });
      document.documentElement.style.scrollSnapType = on ? 'y proximity' : '';
      if (!on) slides.forEach(sl => { sl.classList.remove('is-past'); sl.classList.add('is-active'); sl.removeAttribute('aria-hidden'); });
      stIdx = -1; stScroll();
    };
    dots.forEach((d, k) => d.addEventListener('click', () => {
      const step = (track.offsetHeight - innerHeight) / n;
      scrollTo({ top: track.getBoundingClientRect().top + scrollY + k * step + step * 0.35, behavior: reduce ? 'auto' : 'smooth' });
    }));
    addEventListener('scroll', stScroll, { passive: true }); addEventListener('resize', stSet); stSet();

    /* hero parallax: dog and cat drift at different speeds */
    const hero = $('#aboutHero');
    if (!reduce) addEventListener('scroll', () => { if (scrollY < innerHeight * 1.2) hero.style.setProperty('--py', scrollY); }, { passive: true });

    /* quality steps tick as they come into view */
    const qa = $$('#qa .qa-step');
    if ('IntersectionObserver' in window && !reduce) {
      const qio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const k = qa.indexOf(en.target); setTimeout(() => en.target.classList.add('is-done'), k * 220); qio.unobserve(en.target); } }), { threshold: 0.6 });
      qa.forEach(q => qio.observe(q));
    } else qa.forEach(q => q.classList.add('is-done'));

    const fmt = n => n.toLocaleString('en-IN');
    const countUp = el => {
      const to = +el.dataset.count, sfx = el.dataset.suffix || '';
      if (reduce) { el.textContent = fmt(to) + sfx; return; }
      const t0 = performance.now(), dur = 1400;
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(to * e)) + (k === 1 ? sfx : ''); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const nums = $$('[data-count]');
    if ('IntersectionObserver' in window) {
      const sio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); sio.unobserve(en.target); } }), { threshold: 0.5 });
      nums.forEach(n => sio.observe(n));
    } else nums.forEach(countUp);

    $$('#values .value').forEach(v => v.addEventListener('click', () => v.setAttribute('aria-expanded', v.getAttribute('aria-expanded') !== 'true')));

    const TASTERS = {
      biscuit: { name: 'Biscuit', role: 'Chief taster · Dog', img: 'assets/images/dog.svg', alt: 'Biscuit the dachshund', bg: '#C9DEEA', quote: '“I used to walk away from my bowl. Now I wait by it ten minutes early.”', facts: ['Rescue dachshund, 9 years young', 'Tested more than 40 kitchen recipes', 'Loves: long naps and pumpkin'], fav: 'daily', favName: 'Daily Bowl' },
      mochi: { name: 'Mochi', role: 'Head of cat approval · Cat', img: 'assets/images/cat.svg', alt: 'Mochi the purple cat', bg: '#DCD6EE', quote: '“I am very hard to impress. The salmon one impressed me.”', facts: ['Indoor cat with strong opinions', 'Says no to most new food on day one', 'Loves: sunny windows and catnip mice'], fav: 'salmon', favName: 'Salmon Dream' },
      clover: { name: 'Clover', role: 'Fibre inspector · Rabbit', img: 'assets/images/rabbit.svg', alt: 'Clover the white rabbit', bg: '#D6EADC', quote: '“Hay first, always. Then the crunchy veggie bits.”', facts: ['Small rabbit, big appetite', 'Checks every batch of hay mix', 'Loves: carrot tops and willow balls'], fav: 'meadow', favName: 'Meadow Hay Mix' },
    };
    const tBox = $('#taster');
    const showTaster = key => {
      const d = TASTERS[key];
      $$('#tasterTabs [data-taster]').forEach(b => b.setAttribute('aria-selected', b.dataset.taster === key));
      tBox.classList.add('is-swapping');
      setTimeout(() => {
        $('#tasterImg').src = d.img; $('#tasterImg').alt = d.alt; $('#tasterArt').style.backgroundColor = d.bg;
        $('#tasterRole').textContent = d.role; $('#tasterName').textContent = d.name; $('#tasterQuote').textContent = d.quote;
        $('#tasterFacts').innerHTML = d.facts.map(f => `<li>${f}</li>`).join('');
        const fav = $('#tasterFav'); fav.href = 'product.html?p=' + d.fav; fav.firstChild.textContent = `Favourite: ${d.favName} `;
        tBox.classList.remove('is-swapping');
      }, reduce ? 0 : 220);
    };
    $$('#tasterTabs [data-taster]').forEach((b, i, all) => {
      b.addEventListener('click', () => showTaster(b.dataset.taster));
      b.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { const n = all[(i + k + all.length) % all.length]; n.focus(); showTaster(n.dataset.taster); } });
    });
    showTaster('biscuit');
  }

  /* ============ FAQ ============ */
  $$('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') !== 'true';
      $$('.faq-q').forEach(o => o.setAttribute('aria-expanded', 'false'));
      q.setAttribute('aria-expanded', open);
    });
  });

  /* ============ Newsletter ============ */
  $('#joinForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#joinEmail'), msg = $('#joinMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      msg.textContent = 'Hmm, that email looks a little off. Mind checking it?';
      msg.className = 'mt-3 text-[18px] min-h-[27px] text-[#C2412D]';
      input.classList.add('shake'); setTimeout(() => input.classList.remove('shake'), 500);
      input.focus(); return;
    }
    msg.innerHTML = `<span class="inline-flex items-center gap-2"><span class="toast-ic !bg-ink">${ICONS.mail}</span>Thanks for signing up! Your 15% code is on its way.</span>`;
    msg.className = 'mt-3 text-[18px] min-h-[27px] text-ink';
    input.value = '';
  });

  /* ============ Misc: back to top, scroll reveal, nav links ============ */
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

  /* ================= UX enhancements ================= */
  const fine = matchMedia('(pointer: fine)').matches;

  /* --- Split hero headline into letters (playful hover bounce) --- */
  const splitLetters = root => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3 && n.textContent.trim()) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const wd = document.createElement('span'); wd.className = 'wd'; wd.setAttribute('aria-hidden', 'true');
          [...part].forEach(ch => { const sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = ch; wd.appendChild(sp); });
          frag.appendChild(wd);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(root);
  };
  const h1 = $('#heroTitle');
  h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());

  /* --- Section headings: words slide up from a mask when revealed --- */
  $$('.h-display:not(#pvName)').forEach(h => {
    let i = 0;
    [...h.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          w.appendChild(inner); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === 'SPAN') {
        const w = document.createElement('span'); w.className = 'w';
        n.style.setProperty('--i', i++); n.classList.add('inline-block');
        n.replaceWith(w); w.appendChild(n);
      }
    });
  });

  /* --- Hero intro (quick, plays once) --- */
  requestAnimationFrame(() => {
    document.body.classList.remove('intro-pending');
    document.body.classList.add('intro-run');
    setTimeout(() => document.body.classList.remove('intro-run'), 1600);
  });

  /* --- Scroll progress + pill nav + scrollspy --- */
  const progress = $('#progress'), pill = $('#pill'), pillInd = $('#pillInd');
  const spyLinks = $$('[data-spy]');
  const spyTargets = spyLinks.map(a => document.getElementById(a.dataset.spy));
  let activeSpy = null;
  const moveInd = a => {
    if (!a) { pillInd.style.opacity = 0; return; }
    pillInd.style.opacity = 1; pillInd.style.left = a.offsetLeft + 'px'; pillInd.style.width = a.offsetWidth + 'px';
  };
  updatePill = () => {
    const show = true; // always visible on desktop, so the nav is there from the first screen
    pill.classList.toggle('is-shown', show);
  };
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    updatePill();
    let cur = null;
    spyTargets.forEach((t, i) => { if (t && !t.hidden && t.getBoundingClientRect().top <= innerHeight * 0.45) cur = spyLinks[i]; });
    if (cur !== activeSpy) {
      spyLinks.forEach(a => { a.classList.toggle('is-active', a === cur); a === cur ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
      activeSpy = cur; moveInd(cur);
    }
    howScroll();
  }
  spyLinks.forEach(a => {
    a.addEventListener('mouseenter', () => moveInd(a));
    a.addEventListener('mouseleave', () => moveInd(activeSpy));
  });

  /* --- Pinned "How it works": steps play out while the section holds still --- */
  const how = $('#how'), howSteps = $$('.step', how), howBar = $('#howBar'), howTxt = $('#howStepTxt');
  const maskPath = $('#howMaskPath'), guide = $('#howPath'), dot = $('#howDot');
  const pinOK = () => !reduce && innerHeight >= 420;
  function setPin() {
    const on = pinOK() && !how.hidden;
    how.classList.toggle('pin-on', on);
    // gentle snap so the page settles on each step instead of flying past
    if (!how.hidden) document.documentElement.style.scrollSnapType = on ? 'y proximity' : '';
    howScroll();
  }
  function howScroll() {
    if (!how.classList.contains('pin-on')) { howSteps.forEach(s => s.classList.add('is-active')); return; }
    const track = $('.how-track', how), r = track.getBoundingClientRect();
    const total = track.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    const stepP = Math.min(1, p / 0.85);
    const idx = Math.min(2, Math.floor(stepP * 3));
    howSteps.forEach((s, i) => {
      s.classList.toggle('is-active', i === idx || (stepP >= 1 && i === 2));
      s.classList.toggle('is-done', i < idx);
    });
    howBar.style.width = (stepP * 100) + '%';
    howTxt.textContent = `${idx + 1} / 3`;
    maskPath.setAttribute('stroke-dashoffset', 1 - stepP);
    try {
      const len = guide.getTotalLength(), pt = guide.getPointAtLength(len * stepP);
      dot.style.left = (pt.x / 800 * 100) + '%'; dot.style.top = (pt.y / 80 * 100) + '%';
    } catch (e) {}
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setPin(); moveInd(activeSpy); });
  setPin(); onScroll();
  // re-measure the highlight once the web font has loaded (button widths change)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { moveInd(activeSpy); onScroll(); });

  /* --- Staggered reveal for product cards & ingredient chips handled by CSS delays --- */

})();
