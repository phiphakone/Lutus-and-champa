/* Trang chủ tự cuộn: mỗi 5 giây xuống 1 phần, tối đa 7 phần, hết thì quay lại phần 1.
   Nếu người dùng chạm / cuộn / bấm phím, đồng hồ đếm lại từ đầu và tiếp tục từ phần đang xem. */
(function homeAutoScroll(){
  var INTERVAL = 5 * 1000;
  var MAX_SECTIONS = 7;
  var timer = null;
  var index = 0;
  var resync = true;

  function isHome(){
    var h = location.hash.replace(/^#\/?/, '').split(/[?/]/)[0];
    return h === '' || h === 'home';
  }

  function sections(){
    var main = document.getElementById('main');
    if(!main) return [];
    return Array.prototype.filter.call(main.children, function(el){
      return el.tagName === 'SECTION' && el.offsetHeight > 0;
    }).slice(0, MAX_SECTIONS);
  }

  // Phần đang xem = phần có mép trên gần header nhất
  function currentIndex(list){
    var header = document.querySelector('.site-header');
    var offset = header ? header.getBoundingClientRect().height : 0;
    var best = 0, bestDist = Infinity;
    list.forEach(function(el, i){
      var d = Math.abs(el.getBoundingClientRect().top - offset);
      if(d < bestDist){ bestDist = d; best = i; }
    });
    return best;
  }

  function step(){
    if(!isHome() || document.hidden) return;
    var list = sections();
    if(!list.length) return;
    if(resync){ index = currentIndex(list); resync = false; }
    index = (index + 1) % list.length;
    if(index === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    else list[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function restart(){
    resync = true;
    clearInterval(timer);
    timer = isHome() ? setInterval(step, INTERVAL) : null;
  }

  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function(evt){
    window.addEventListener(evt, restart, { passive: true });
  });
  window.addEventListener('hashchange', restart);
  restart();
})();
