const header=document.querySelector('header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>8));
const links=document.querySelectorAll('.nav-menu a');
links.forEach(a=>{
  const p=new URL(a.href,location.href).pathname.replace(/\/index\.html?$/,'/');
  const l=location.pathname.replace(/\/index\.html?$/,'/');
  if(p===l)a.classList.add('active');
});
const y=document.getElementById('year');
if(y)y.textContent=new Date().getFullYear();
