// mobile nav toggle
const burger = document.getElementById('burgerBtn');
const navList = document.querySelector('nav ul');
burger.addEventListener('click', () => {
  const isOpen = navList.style.display === 'flex';
  navList.style.display = isOpen ? 'none' : 'flex';
  navList.style.flexDirection = 'column';
  navList.style.position = 'absolute';
  navList.style.top = '64px';
  navList.style.left = '0';
  navList.style.right = '0';
  navList.style.background = '#1b1e26';
  navList.style.padding = '20px 24px';
  navList.style.gap = '18px';
});

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  if(item.classList.contains('open')){
    a.style.maxHeight = a.scrollHeight + 'px';
  }
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-a').style.maxHeight = null;
    });
    if(!isOpen){
      item.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});