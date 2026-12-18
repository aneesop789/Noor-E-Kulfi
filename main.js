(function(){
const M='https://static.wixstatic.com/media/0cfc2e_';
const LOGO='images/logo.jpeg';
document.head.insertAdjacentHTML('beforeend',`<link rel="icon" href="${LOGO}">`);
const NAV=[['index.html','Home'],['menu.html','Menu'],['about-us.html','About Us'],['our-impact.html','Our Impact'],['contact-us.html','Contact Us'],['cart.html','Cart (<span class="cartN">0</span>)']];
const SOCIAL=[['Facebook','facebook.com/share/1KCG4TMp2c/?mibextid=wwXIfr'],['Instagram','instagram.com/noor.e.kulfi?gwpx=NWx6bmQ4YmJzbmJo'],['YouTube','youtube.com/@NOOR-E-KULFI'],['LinkedIn','linkedin.com/company/noor-e-kulfi/']];
const PRODUCTS=[
 {id:'saffron-kashmiri-kulfi',name:'Saffron Kashmiri Kulfi',price:64,img:M+'d81331b8a0274f73865743c21830ada6~mv2.jpg',desc:'Luxuriously creamy kulfi infused with aromatic saffron and finished with premium dry fruits.'},
 {id:'pista-kulfi',name:'Pista Kulfi',price:59,img:M+'356f3ab45c544165adb8cd5548423718~mv2.jpg',desc:'Creamy pistachio kulfi with a rich nutty finish.'},
 {id:'badam-kulfi',name:'Badam Kulfi',price:49,img:M+'1edeaaa5a19d4ef9901cc62e78678f05~mv2.jpg',desc:'Smooth almond kulfi made for lovers of classic rich flavours.'},
 {id:'kesar-badam-kulfi',name:'Kesar Badam Kulfi',price:69,img:M+'83a5230f2fe54b73831f8c61ac8845cc~mv2.jpg',desc:'A decadent combination of saffron and roasted almond flavours.'},
 {id:'dry-fruit-special',name:'Dry Fruit Special',price:45,img:M+'35f7c02d14a643aa8c91ef9903163d92~mv2.jpg',desc:'Loaded with premium chopped nuts for a rich and indulgent bite.'},
 {id:'malai-matka-kulfi',name:'Malai Matka Kulfi',price:39,img:M+'efd34299c03640a69ef566f86a384ed6~mv2.jpg',desc:'Classic creamy kulfi with a delicate milky richness.'}
];

/* ---- shared header & footer (single source for every page) ---- */
const cur=(location.pathname.split('/').pop()||'index').replace('.html','');
const link=([href,label])=>`<li><a ${href.replace('.html','')===cur?'class="on" ':''}href="${href}">${label}</a></li>`;
const main=document.querySelector('main');
main.insertAdjacentHTML('beforebegin',`<header><div class="wrap bar">
<a class="logo" href="index.html" aria-label="Noor-E-Kulfi home"><img src="${LOGO}" alt="Noor-E-Kulfi logo"></a>
<button class="burger" aria-label="Toggle menu" aria-expanded="false" id="burger">&#9776;</button>
<nav aria-label="Main"><ul id="menu">${NAV.map(link).join('')}</ul></nav></div></header>`);
main.insertAdjacentHTML('afterend',`<footer><div class="wrap"><img src="${LOGO}" alt="Noor-E-Kulfi">
<p>© Noor-E-Kulfi. All rights reserved.</p>
<ul class="social">${SOCIAL.map(([n,d])=>`<li><a href="https://www.${d}">${n}</a></li>`).join('')}</ul></div></footer>`);

const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));

/* ---- menu page: render cards from PRODUCTS ---- */
const grid=document.getElementById('products');
if(grid)grid.innerHTML=PRODUCTS.map(p=>`<article class="pcard"><img loading="lazy" src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>${p.desc}</p><span class="price">₹${p.price}</span><button class="btn" data-add="${p.id}">ADD TO ORDER</button></div></article>`).join('');

/* ---- cart (localStorage) ---- */
const KEY='noor_cart';
const get=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const count=()=>{const n=Object.values(get()).reduce((a,b)=>a+b,0);document.querySelectorAll('.cartN').forEach(e=>e.textContent=n)};
const put=c=>{try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}count()};
window.NK={products:PRODUCTS,get,put,add:id=>{const c=get();c[id]=(c[id]||0)+1;put(c)}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-add]');if(!t)return;
 NK.add(t.dataset.add);const o=t.textContent;t.textContent='ADDED ✓';setTimeout(()=>t.textContent=o,1200)});
count();
})();
