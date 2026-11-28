if('scrollRestoration' in history) history.scrollRestoration = 'manual';
// Chiều cao thật của khung nhìn — dùng thay cho 100vh/svh vì trình duyệt máy tính bảng tính sai khi ẩn thanh công cụ
function setAppHeight(){ document.documentElement.style.setProperty('--app-h', window.innerHeight + 'px'); }
setAppHeight();
/* Lotus & Champa — trang băng chuyền sản phẩm, tự chạy và tự xuống từng phần.
   Chỉnh tốc độ ở 3 dòng dưới đây. */
const ROTATE_MS = 2200;        // mỗi bao lâu xoay sang sản phẩm kế tiếp
const TURNS_PER_SECTION = 4;   // xoay mấy lần thì xuống phần tiếp theo
const CONTACT_MS = 6000;       // ở phần liên hệ bao lâu rồi quay lại đầu trang
const RESUME_AFTER_TOUCH_MS = 8000; // người xem chạm/cuộn thì đợi bao lâu mới tự chạy lại

const ZALO = 'https://zalo.me/0876538207';
const vnd = n => n.toLocaleString('vi-VN') + '₫';

/* ---------- Dữ liệu ---------- */
const SECTIONS = [
  {
    id:'hero', shape:'land', arch:'#1F4D3A', accent:'#E3C27A', bg:'#F6EFE4',
    eyebrow:'Lotus & Champa · Combo meal kit',
    title:'Hương vị hai bờ Mekong',
    lead:'Đặc sản Lào và Việt Nam đóng hộp sẵn — mở ra, nấu 15 phút, cả nhà cùng ăn.',
    ring:'Lotus & Champa · Hương vị hai bờ Mekong · ',
    items:[
      {img:'combo-1', name:'Combo Giao Thoa Di Sản', meta:'Nem truyền thống · Lạp Lào · Hũ Chéo Bông', price:239000, save:30000},
      {img:'combo-2', name:'Combo Sum Họp Hữu Nghị', meta:'Lẩu hải sản Bosa Vân Đồn · Sai Oua · Xôi nếp Lào', price:369000, save:40000},
      {img:'combo-3', name:'Combo Vị Ngon Quảng Ninh', meta:'Chả mực & Xôi nếp · Khâu nhục Tiên Yên · Chè Thạch đen', price:319000, save:35000},
      {img:'combo-4', name:'Combo Tiệc Hai Bờ Mekong', meta:'Gà hấp Trà hoa vàng · Or Lam · Miến xào hải sản · Khai Pen', price:589000, save:60000},
      {img:'combo-5', name:'Combo Ăn Vặt Năng Động', meta:'Bún tôm bánh đa Hải Hà · Tam Mak Hoong · Chè trà hoa vàng', price:189000, save:20000},
    ]
  },
  {
    id:'lao', shape:'port', arch:'#14306B', accent:'#F0B94B', bg:'#F3EEE7',
    eyebrow:'<span class="lo">ສິນຄ້າລາວ</span> · Sản phẩm Lào',
    title:'Đặc sản từ đất nước Champa',
    lead:'Thủ công, cà phê Bolaven, rong Mekong — mang về từ Luang Prabang, Vientiane.',
    ring:'ສະບາຍດີ · Sabaidee · Sản phẩm Lào · ',
    items:[
      {img:'lao-bag-1', name:'Túi đan thủ công Lào', meta:'Tre & cói · dệt tay Luang Prabang', price:480000, old:650000},
      {img:'lao-caphe-1', name:'Cà phê Bolaven rang xay', meta:'Cao nguyên Nam Lào', price:120000},
      {img:'lao-chanvay-1', name:'Chân váy Sinh Lào', meta:'Tơ tằm dệt tay', price:1000000},
      {img:'lao-kaipen-1', name:'Kaipen — rong Mekong sấy', meta:'Đặc sản Luang Prabang', price:120000},
      {img:'lao-khaoniew-1', name:'Khao Niew — xôi nếp Lào', meta:'Linh hồn ẩm thực Lào', price:20000},
      {img:'lao-laolao-1', name:'Rượu Lao-Lao truyền thống', meta:'Nấu từ gạo nếp', price:100000},
      {img:'lao-shantuyet-1', name:'Trà Shan Tuyết Lào', meta:'Từ cây chè cổ thụ', price:80000},
      {img:'lao-textile-1', name:'Khăn Pha Khao Ma', meta:'Dệt thủ công', price:380000, old:520000},
      {img:'lao-thatluong-1', name:'Mô hình Thạt Luổng', meta:'Biểu tượng của Lào', price:150000},
      {img:'lao-chuoiran-1', name:'Chuối sấy giòn Lào', meta:'Snack tự nhiên', price:15000},
    ]
  },
  {
    id:'viet-nam', shape:'port', arch:'#B3261E', accent:'#F6CB52', bg:'#FBF0E4',
    eyebrow:'Sản phẩm Việt Nam',
    title:'Quà quê Việt, gói trọn yêu thương',
    lead:'Trà hoa vàng Ba Chẽ, mật ong Bình Liêu, nón lá, gốm Đông Triều và nhiều hơn nữa.',
    ring:'Xin chào · Sản phẩm Việt Nam · ',
    items:[
      {img:'vn-trahoavang-1', name:'Trà hoa vàng Ba Chẽ', meta:'Túi lọc · Quảng Ninh', price:80000, old:120000},
      {img:'vn-matong-bl-1', name:'Mật ong Bình Liêu', meta:'Ong rừng bán tự nhiên', price:225000, old:350000},
      {img:'vn-nonla-1', name:'Nón lá Việt Nam', meta:'Biểu tượng văn hoá', price:80000},
      {img:'vn-bakich-1', name:'Rượu ba kích Ba Chẽ', meta:'Đặc sản Quảng Ninh', price:180000},
      {img:'vn-trasen-1', name:'Trà sen Tây Hồ', meta:'Hương vị Hà Nội', price:150000},
      {img:'vn-gomsu-1', name:'Gốm sứ Đông Triều', meta:'Mỹ nghệ Quảng Ninh', price:50000},
      {img:'vn-collagenvensao-1', name:'Collagen Yến Sào Hạ Long', meta:'Làm đẹp từ bên trong', price:250000, old:400000},
      {img:'vn-tuidanmay-1', name:'Túi đan mây Hội An', meta:'Thủ công · sống xanh', price:150000},
      {img:'vn-banhpia-1', name:'Bánh Pía Sóc Trăng', meta:'Giao thoa văn hoá', price:60000},
      {img:'vn-banhdauxanh-1', name:'Bánh đậu xanh Hải Dương', meta:'Đặc sản Bắc Bộ', price:40000},
    ]
  },
  {
    id:'meal-kit-lao', shape:'land', arch:'#5E3B1E', accent:'#EBBE6A', bg:'#F4ECE0',
    eyebrow:'<span class="lo">ຊຸດອາຫານລາວ</span> · Meal kit Lào',
    title:'Bộ meal kit Lào',
    lead:'Nguyên liệu sơ chế sẵn, gia vị chuẩn vị Lào. Giá dự kiến cho mỗi bộ.',
    ring:'Meal kit Lào · Nấu ngay tại nhà · ',
    items:[
      {img:'mk-lao-1', name:'Lạp Lào', meta:'Larb Lao', price:75000},
      {img:'mk-lao-2', name:'Or Lam', meta:'<span class="lo">ເອາະຫຼາມ</span> · món hầm Luang Prabang', price:70000},
      {img:'mk-lao-3', name:'Khai Pen', meta:'<span class="lo">ໄຄແຜ່ນ</span> · rong Mekong ép tấm', price:49000},
      {img:'mk-lao-4', name:'Chéo bông', meta:'Jeow Bong', price:45000},
      {img:'mk-lao-5', name:'Xôi nếp Lào', meta:'Khao Niew Lao', price:35000},
      {img:'mk-lao-6', name:'Nộm đu đủ Lào', meta:'Tam Mak Hoong', price:49000},
      {img:'mk-lao-7', name:'Xúc xích Lào', meta:'Sai Oua', price:89000},
      {img:'mk-lao-8', name:'Cá hấp lá chuối', meta:'Mok Pa', price:99000},
      {img:'mk-lao-9', name:'Gà nướng Lào', meta:'Ping Kai', price:99000},
      {img:'mk-lao-10', name:'Bánh canh Lào', meta:'Khao Piak Sen', price:89000},
    ]
  },
  {
    id:'meal-kit-viet-nam', shape:'land', arch:'#1E5B4E', accent:'#EFC76B', bg:'#EEF0E6',
    eyebrow:'Meal kit Việt Nam',
    title:'Bộ meal kit Việt Nam',
    lead:'Đặc sản Quảng Ninh và món truyền thống, đóng hộp sẵn để nấu tại nhà. Giá dự kiến cho mỗi bộ.',
    ring:'Meal kit Việt Nam · Đặc sản Quảng Ninh · ',
    items:[
      {img:'mk-vn-1', name:'Nem rán truyền thống', meta:'Miến dong Bình Liêu OCOP', price:65000},
      {img:'mk-vn-2', name:'Chả mực Hạ Long & Xôi nếp', meta:'Nếp cái hoa vàng Đông Triều', price:149000},
      {img:'mk-vn-3', name:'Khâu nhục Tiên Yên', meta:'OCOP 4 sao', price:129000},
      {img:'mk-vn-4', name:'Gà Tiên Yên hấp Trà hoa vàng', meta:'Trà hoa vàng Ba Chẽ', price:189000},
      {img:'mk-vn-5', name:'Bún tôm bánh đa Hải Hà', meta:'Đặc sản vùng biển', price:79000},
      {img:'mk-vn-6', name:'Miến xào sá sùng Vân Đồn', meta:'Hải sản Vân Đồn', price:90000},
      {img:'mk-vn-7', name:'Phở cối tráng tay Hà Cối', meta:'Đầm Hà', price:89000},
      {img:'mk-vn-8', name:'Nộm ngó sen hải sản Đầm Hà', meta:'Thanh mát, giòn sần sật', price:69000},
      {img:'mk-vn-9', name:'Chè Trà hoa vàng & Thạch đen', meta:'Bình Liêu', price:59000},
      {img:'mk-vn-10', name:'Lẩu hải sản Vân Đồn', meta:'Bosa OCOP', price:199000},
    ]
  },
  { id:'lien-he', contact:true, arch:'#1F4D3A', accent:'#E3C27A' }
];

/* ---------- Dựng HTML ---------- */
const main = document.getElementById('panels');
const dotsNav = document.getElementById('dots');

function priceHTML(it){
  if(it.save) return `${vnd(it.price)} <s>tiết kiệm ${vnd(it.save)}</s>`;
  if(it.old) return `${vnd(it.price)} <s>${vnd(it.old)}</s>`;
  return (it.img.startsWith('mk-') ? '<small>Giá dự kiến</small> ' : '') + vnd(it.price);
}

function buildCarousel(sec, idx){
  const el = document.createElement('section');
  el.className = 'panel';
  el.id = sec.id;
  el.style.setProperty('--arch', sec.arch);
  el.style.setProperty('--accent', sec.accent);
  el.style.setProperty('--bg', sec.bg);
  el.setAttribute('aria-label', sec.title);

  // Lặp lại danh sách để mỗi bước xoay khoảng 36 độ
  const reps = Math.max(1, Math.round(10 / sec.items.length));
  const list = Array.from({length: sec.items.length * reps}, (_, i) => sec.items[i % sec.items.length]);
  const STEP = 360 / list.length;

  el.innerHTML = `
    <div class="panel-head">
      <span class="eyebrow">${sec.eyebrow}</span>
      <${idx === 0 ? 'h1' : 'h2'} class="title">${sec.title}</${idx === 0 ? 'h1' : 'h2'}>
      <p class="lead">${sec.lead}</p>
    </div>
    <div class="arch"><svg class="ring" aria-hidden="true"><defs><path id="ring-${sec.id}"/></defs><text><textPath href="#ring-${sec.id}"></textPath></text></svg></div>
    <div class="wheel">${list.map((it, i) => `
      <div class="item" data-i="${i}" style="--a:${i * STEP}deg">
        <button class="card" type="button" tabindex="-1" aria-label="${it.name}">
          <img src="img/${it.img}.webp" alt="${it.name}" decoding="async">
        </button>
      </div>`).join('')}
    </div>
    <div class="info" aria-live="polite">
      <div class="info-name"></div>
      <div class="info-meta"></div>
      <div class="info-price"></div>
      <div class="info-actions">
        <a class="btn" href="${ZALO}" target="_blank" rel="noopener">Đặt qua Zalo</a>
        <button class="btn btn-ghost" type="button" data-next>Xem tiếp →</button>
      </div>
    </div>
    <button class="nav-arrow nav-prev" type="button" aria-label="Sản phẩm trước">←</button>
    <button class="nav-arrow nav-next" type="button" aria-label="Sản phẩm sau">→</button>
    <div class="count"></div>
    <div class="progress"><i></i></div>`;
  main.appendChild(el);

  const wheel = el.querySelector('.wheel');
  const items = [...el.querySelectorAll('.item')];
  const ring = el.querySelector('.ring');
  const info = el.querySelector('.info');
  let t = 0, geo = null, swapTimer = null;

  const wrap = d => { const m = list.length; d = ((d % m) + m) % m; return d > m / 2 ? d - m : d; };

  function render(first){
    const active = ((t % list.length) + list.length) % list.length;
    wheel.style.transform = `rotate(${-t * STEP}deg)`;
    ring.style.transform = `rotate(${-t * STEP * 0.5}deg)`;
    items.forEach((node, i) => {
      const d = Math.abs(wrap(i - t)) * STEP;
      node.classList.toggle('is-active', i === active);
      node.classList.toggle('is-hidden', d > 100);
    });
    const it = list[active];
    const fill = () => {
      info.querySelector('.info-name').textContent = it.name;
      info.querySelector('.info-meta').innerHTML = it.meta;
      info.querySelector('.info-price').innerHTML = priceHTML(it);
      el.querySelector('.count').textContent =
        String(active % sec.items.length + 1).padStart(2, '0') + ' / ' + String(sec.items.length).padStart(2, '0');
      info.classList.remove('is-swap');
    };
    clearTimeout(swapTimer);
    if(first){ fill(); return; }
    info.classList.add('is-swap');
    swapTimer = setTimeout(fill, 300);
  }

  function layout(){
    const w = el.clientWidth, h = el.clientHeight, mobile = w < 700, land = sec.shape === 'land';
    let cw, ch;
    if(land){ cw = mobile ? 256 : 380; ch = Math.round(cw / 1.5); }
    else { cw = mobile ? 178 : 240; ch = Math.round(cw * 1.25); }
    const head = el.querySelector('.panel-head');
    const gapTop = mobile ? 16 : 20, gapInfo = mobile ? 14 : 18, gapBottom = 30;
    // Màn hình thấp (máy tính bảng xoay ngang): nếu thẻ phải thu quá nhỏ thì gọn tiêu đề lại (ẩn dòng mô tả)
    const roomFor = () => h - (head.offsetTop + head.offsetHeight) - gapTop - gapInfo - (info.offsetHeight || 170) - gapBottom;
    el.classList.remove('is-tight', 'is-tighter');
    if(roomFor() < ch * 0.8) el.classList.add('is-tight');
    if(roomFor() < ch * 0.6) el.classList.add('is-tighter');
    // Đặt thẻ + phần chữ vào giữa khoảng trống còn lại dưới tiêu đề
    const headBottom = head.offsetTop + head.offsetHeight;
    const infoH = info.offsetHeight || 170;
    const room = roomFor();
    if(ch > room){ const k = Math.max(0.42, room / ch); cw = Math.round(cw * k); ch = Math.round(ch * k); }
    const block = ch + gapInfo + infoH;
    const free = h - headBottom - block - 30;
    const cy0 = headBottom + Math.max(gapTop, free * 0.45) + ch / 2;
    const R = mobile ? (land ? 360 : 330) : Math.min(Math.max(w * (land ? 0.42 : 0.36), land ? 480 : 440), land ? 680 : 600);
    const cy = cy0 + R;
    const Ra = R - ch * 0.22;
    geo = {cw, ch, R};
    el.style.setProperty('--cw', cw + 'px');
    el.style.setProperty('--ch', ch + 'px');
    wheel.style.top = cy + 'px';
    items.forEach(n => n.style.transform = `translate(-50%,-50%) rotate(var(--a)) translateY(${-R}px)`);
    const arch = el.querySelector('.arch');
    Object.assign(arch.style, {top: (cy - Ra) + 'px', width: Ra * 2 + 'px', height: Ra * 2 + 'px'});
    // Chữ chạy vòng quanh mép vòm
    const fs = mobile ? 12 : 15, rr = Ra - (mobile ? 24 : 32);
    ring.setAttribute('viewBox', `0 0 ${Ra * 2} ${Ra * 2}`);
    ring.querySelector('path').setAttribute('d',
      `M ${Ra} ${Ra - rr} a ${rr} ${rr} 0 1 1 -0.01 0`);
    const circ = 2 * Math.PI * rr;
    const reps = Math.max(1, Math.floor(circ / (sec.ring.length * fs * 0.86)));
    const tp = ring.querySelector('textPath');
    tp.textContent = sec.ring.repeat(reps);
    tp.setAttribute('textLength', Math.floor(circ - 2));
    tp.setAttribute('lengthAdjust', 'spacing');
    ring.querySelector('text').setAttribute('font-size', fs);
    info.style.top = (cy0 + ch / 2 + gapInfo) + 'px';
    el.querySelectorAll('.nav-arrow').forEach(b => b.style.top = (cy0 - 23) + 'px');
  }

  function turn(d){ t += d; render(); }
  function goTo(i){ const d = wrap(i - t); if(d){ t += d; render(); } }

  items.forEach(n => n.querySelector('.card').addEventListener('click', () => { userActed(); goTo(+n.dataset.i); }));
  el.querySelector('.nav-prev').addEventListener('click', () => { userActed(); turn(-1); });
  el.querySelector('.nav-next').addEventListener('click', () => { userActed(); turn(1); });
  el.querySelector('[data-next]').addEventListener('click', () => { userActed(); turn(1); });

  // Vuốt ngang để xoay
  let sx = 0, sy = 0;
  el.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
  el.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  }, {passive:true});

  render(true); layout();
  return {el, turn, layout, progress: el.querySelector('.progress i')};
}

function buildContact(sec){
  const el = document.createElement('section');
  el.className = 'panel contact';
  el.id = sec.id;
  el.style.setProperty('--arch', sec.arch);
  el.style.setProperty('--accent', sec.accent);
  el.setAttribute('aria-label', 'Liên hệ đặt hàng');
  el.innerHTML = `
    <div class="contact-flowers">
      <img src="img/combo-1.webp" alt=""><img src="img/lao-bag-1.webp" alt=""><img src="img/vn-trahoavang-1.webp" alt="">
    </div>
    <span class="eyebrow">Đặt hàng · <span class="lo">ສັ່ງຊື້</span></span>
    <h2>Mang hương vị Lào – Việt về nhà</h2>
    <p class="lead">Nhắn cho Lotus &amp; Champa để được tư vấn, báo giá cuối cùng và giao hàng.</p>
    <div class="contact-grid">
      <a href="${ZALO}" target="_blank" rel="noopener"><b>💬</b>Zalo<span>0876 538 207</span></a>
      <a href="tel:0876538207"><b>📞</b>Gọi điện<span>0876 538 207</span></a>
      <a href="https://www.facebook.com/profile.php?id=61589673043225" target="_blank" rel="noopener"><b>👍</b>Facebook<span>Lotus &amp; Champa</span></a>
    </div>
    <a class="btn" href="#hero">↑ Xem lại từ đầu</a>
    <p class="foot">© 2026 Lotus &amp; Champa · Cầu nối văn hoá Lào – Việt</p>
    <div class="progress"><i></i></div>`;
  main.appendChild(el);
  return {el, layout(){}, progress: el.querySelector('.progress i')};
}

const panels = SECTIONS.map((s, i) => s.contact ? buildContact(s) : buildCarousel(s, i));

panels.forEach((p, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', 'Phần ' + (i + 1));
  b.addEventListener('click', () => { userActed(); p.el.scrollIntoView({behavior:'smooth'}); });
  dotsNav.appendChild(b);
});

/* ---------- Tự chạy ---------- */
let current = 0, auto = true, timers = [], resumeTimer = null, lastAct = 0;

function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

function setProgress(p, ms){
  if(!p.progress) return;
  const bar = p.progress;
  bar.style.transition = 'none'; bar.style.width = '0';
  if(!ms) return;
  bar.getBoundingClientRect();
  bar.style.transition = `width ${ms}ms linear`; bar.style.width = '100%';
}

function goSection(i){ panels[i].el.scrollIntoView({behavior:'smooth'}); }

function schedule(){
  clearTimers();
  panels.forEach(p => setProgress(p, 0));
  if(!auto) return;
  const p = panels[current];
  if(p.turn){
    setProgress(p, ROTATE_MS * TURNS_PER_SECTION);
    for(let k = 1; k <= TURNS_PER_SECTION; k++){
      timers.push(setTimeout(() => {
        if(k < TURNS_PER_SECTION) p.turn(1);
        else goSection((current + 1) % panels.length);
      }, ROTATE_MS * k));
    }
  } else {
    setProgress(p, CONTACT_MS);
    timers.push(setTimeout(() => goSection(0), CONTACT_MS));
  }
}

function userActed(){
  lastAct = Date.now();
  if(!auto) return;
  clearTimers();
  panels.forEach(p => setProgress(p, 0));
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(schedule, RESUME_AFTER_TOUCH_MS);
}

['wheel', 'touchstart', 'keydown'].forEach(evt => window.addEventListener(evt, userActed, {passive:true}));

const autoBtn = document.getElementById('autoBtn');
autoBtn.addEventListener('click', () => {
  auto = !auto;
  autoBtn.setAttribute('aria-pressed', String(auto));
  autoBtn.querySelector('.pill-text').textContent = auto ? 'Tự chạy' : 'Đã dừng';
  clearTimeout(resumeTimer);
  schedule();
});

// Biết đang ở phần nào
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const i = panels.findIndex(p => p.el === e.target);
    if(i === current && timers.length) return;
    current = i;
    [...dotsNav.children].forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    document.body.dataset.section = SECTIONS[i].id;
    // Người xem vừa tự cuộn: để bộ hẹn giờ "chạy lại" lo, không tự chạy ngay
    if(Date.now() - lastAct < RESUME_AFTER_TOUCH_MS){ clearTimers(); panels.forEach(p => setProgress(p, 0)); return; }
    schedule();
  });
}, {threshold: 0.6});
panels.forEach(p => io.observe(p.el));

document.addEventListener('visibilitychange', () => { if(document.hidden) clearTimers(); else schedule(); });

let rz, lastH = window.innerHeight, lastW = window.innerWidth;
function onResize(){
  clearTimeout(rz);
  rz = setTimeout(() => {
    if(window.innerHeight === lastH && window.innerWidth === lastW) return;
    lastH = window.innerHeight; lastW = window.innerWidth;
    setAppHeight();
    panels.forEach(p => p.layout());
    // giữ đúng phần đang xem sau khi đổi kích thước / xoay máy
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, panels[current].el.offsetTop);
    document.documentElement.style.scrollBehavior = '';
  }, 150);
}
window.addEventListener('resize', onResize);
window.visualViewport && window.visualViewport.addEventListener('resize', onResize);
window.addEventListener('orientationchange', onResize);
// Phông chữ tải xong thì tiêu đề đổi kích thước — đo lại
document.fonts && document.fonts.ready.then(() => panels.forEach(p => p.layout()));
