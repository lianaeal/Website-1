const countNode = document.getElementById('cart-count');
const toast = document.getElementById('toast');
let count = 0, toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}

document.querySelectorAll('.add-cart').forEach(button=>button.addEventListener('click',()=>{
  count += 1;
  countNode.textContent = String(count);
  showToast('به سبد خرید نمایشی اضافه شد ♡');
}));

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  const chosen=button.dataset.filter;
  document.querySelectorAll('.product-card').forEach(card=>{
    card.hidden = chosen!=='all' && card.dataset.category!==chosen;
  });
}));

document.querySelectorAll('.heart').forEach(button=>button.addEventListener('click',()=>{
  button.classList.toggle('liked');
  button.textContent=button.classList.contains('liked')?'♥':'♡';
  showToast(button.classList.contains('liked')?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد');
}));

const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{
  const opened=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(opened));
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
}));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
