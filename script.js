const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const search=document.getElementById('product-search'), max=document.getElementById('max-price'), sort=document.getElementById('product-sort');
function renderCatalog(){
 const q=search.value.trim().toLocaleLowerCase('de'); const limit=max.value===''?Infinity:Number(max.value);
 let items=PRODUCTS.filter(p=>p.name.toLocaleLowerCase('de').includes(q)&&(limit===Infinity||(p.price!==null&&p.price<=limit)));
 if(sort.value==='asc')items.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
 if(sort.value==='desc')items.sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity));
 if(sort.value==='name')items.sort((a,b)=>a.name.localeCompare(b.name,'de'));
 document.querySelectorAll('[data-category]').forEach(d=>{
 const id=Number(d.dataset.category), list=items.filter(p=>p.category===id), grid=d.querySelector('.product-grid');
 d.hidden=!list.length&&(id!==0||q!==''||limit!==Infinity);
 if(id===0)return;
 grid.replaceChildren();
 for(const p of list){const card=document.createElement('article');card.className='product-card';const info=document.createElement('div');info.className='product-info';const h=document.createElement('h3');h.textContent=p.name;const price=document.createElement('p');price.className='price';price.textContent=p.price===null?p.priceLabel:new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(p.price);const a=document.createElement('a');a.className='product-link';a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent=p.direct?'Zur Einzelanzeige ↗':'Zum Händlerprofil ↗';const mail=document.createElement('a');mail.className='product-link';mail.href='mailto:dolmar.wuchner@googlemail.com?subject='+encodeURIComponent('Anfrage: '+p.name);mail.textContent='Produkt anfragen';info.append(h,price,a,document.createElement('br'),mail);if(p.images?.length){const gallery=document.createElement('div');gallery.style.cssText='display:flex;flex-wrap:wrap;gap:6px;padding:8px';p.images.forEach((src,i)=>{const link=document.createElement('a');link.href=src;link.target='_blank';link.rel='noopener';link.style.cssText=i===0?'width:100%':'width:30%';const img=document.createElement('img');img.src=src;img.alt=p.name+' – Ansicht '+(i+1);img.loading='lazy';img.style.cssText='width:100%;height:auto;display:block;border-radius:4px';link.append(img);gallery.append(link);});card.append(gallery);}card.append(info);grid.append(card);}
 if(q||limit!==Infinity||sort.value!=='default')d.open=!!list.length;
 });
 document.getElementById('product-count').textContent=items.length+' von '+PRODUCTS.length+' erfassten Artikeln';
}
[search,max,sort].forEach(e=>e.addEventListener('input',renderCatalog));document.getElementById('reset-filter').addEventListener('click',()=>{search.value='';max.value='';sort.value='default';renderCatalog();});renderCatalog();
