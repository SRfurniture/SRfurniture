/*sofa.html*/

const WHATSAPP='919100000000';
let cart=JSON.parse(localStorage.getItem('sr_cart')||'[]');
function save(){localStorage.setItem('sr_cart',JSON.stringify(cart));updateCart()}
function updateCart(){document.getElementById('count').textContent=cart.reduce((s,p)=>s+p.qty,0)}
function addToCart(id,name,price){
  const p=cart.find(x=>x.id===id); if(p)p.qty++; else cart.push({id,name,price,qty:1});
  save(); alert(name+' added to cart');
}
function buyNow(name,price){
  const msg=encodeURIComponent('Hello SR Furnitures, I am interested in '+name+' priced at '+price+'. Please share availability and details.');
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
function filterProducts(){
  const q=document.getElementById('search').value.toLowerCase();
  document.querySelectorAll('.product').forEach(p=>p.style.display=p.dataset.name.includes(q)?'':'none');
}
function openCart(){
  if(!cart.length){alert('Your cart is empty.');return}
  const lines=cart.map(p=>`${p.name} x ${p.qty} — ${p.price}`).join('\n');
  const msg=encodeURIComponent('Hello FURBO Furniture, I would like to order:\n'+lines);
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
updateCart();

/*chair.html*/
const WHATSAPP='919100000000';
let cart=JSON.parse(localStorage.getItem('sr_cart')||'[]');

function saveCart(){
  localStorage.setItem('sr_cart',JSON.stringify(cart));
  updateCart();
}
function updateCart(){
  document.getElementById('count').textContent=cart.reduce((sum,p)=>sum+p.qty,0);
}
function addToCart(id,name,price){
  const existing=cart.find(p=>p.id===id);
  if(existing) existing.qty++;
  else cart.push({id,name,price,qty:1});
  saveCart();
  alert(name+' added to cart');
}
function buyNow(name,price){
  const msg=encodeURIComponent(
    'Hello FURBO Furniture, I am interested in '+name+
    ' priced at '+price+'. Please share availability and details.'
  );
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
function filterProducts(){
  const q=document.getElementById('search').value.toLowerCase().trim();
  document.querySelectorAll('.product').forEach(card=>{
    card.style.display=card.dataset.search.includes(q)?'':'none';
  });
}
function clearSearch(){
  document.getElementById('search').value='';
  filterProducts();
}
function openCart(){
  if(!cart.length){
    alert('Your cart is empty.');
    return;
  }
  const lines=cart.map(p=>p.name+' x '+p.qty+' — '+p.price).join('\n');
  const msg=encodeURIComponent('Hello FURB OFurniture, I would like to order:\n'+lines);
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
updateCart();

/*dining.html*/

const WHATSAPP='919100000000';
let cart=JSON.parse(localStorage.getItem('sr_cart')||'[]');

function saveCart(){
  localStorage.setItem('sr_cart',JSON.stringify(cart));
  updateCart();
}
function updateCart(){
  document.getElementById('count').textContent=cart.reduce((sum,p)=>sum+p.qty,0);
}
function addToCart(id,name,price){
  const existing=cart.find(p=>p.id===id);
  if(existing) existing.qty++;
  else cart.push({id,name,price,qty:1});
  saveCart();
  alert(name+' added to cart');
}
function buyNow(name,price){
  const msg=encodeURIComponent(
    'Hello FURBO Furniture, I am interested in '+name+
    ' priced at '+price+'. Please share availability and details.'
  );
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
function filterProducts(){
  const q=document.getElementById('search').value.toLowerCase().trim();
  document.querySelectorAll('.product').forEach(card=>{
    card.style.display=card.dataset.search.includes(q)?'':'none';
  });
}
function clearSearch(){
  document.getElementById('search').value='';
  filterProducts();
}
function openCart(){
  if(!cart.length){
    alert('Your cart is empty.');
    return;
  }
  const lines=cart.map(p=>p.name+' x '+p.qty+' — '+p.price).join('\\n');
  const msg=encodeURIComponent('Hello FURBO Furniture, I would like to order:\\n'+lines);
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
updateCart();

/*bedroom.html*/


const WHATSAPP='919100000000';
let cart=JSON.parse(localStorage.getItem('sr_cart')||'[]');


function saveCart(){
  localStorage.setItem('sr_cart',JSON.stringify(cart));
  updateCart();
}
function updateCart(){
  document.getElementById('count').textContent=cart.reduce((sum,p)=>sum+p.qty,0);
}
function addToCart(id,name,price){
  const existing=cart.find(p=>p.id===id);
  if(existing) existing.qty++;
  else cart.push({id,name,price,qty:1});
  saveCart();
  alert(name+' added to cart');
}
function buyNow(name,price){
  const msg=encodeURIComponent(
    'Hello FURBO Furniture, I am interested in '+name+
    ' priced at '+price+'. Please share availability and details.'
  );
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
function filterProducts(){
  const q=document.getElementById('search').value.toLowerCase().trim();
  document.querySelectorAll('.product').forEach(card=>{
    card.style.display=card.dataset.search.includes(q)?'':'none';
  });
}
function clearSearch(){
  document.getElementById('search').value='';
  filterProducts();
}
function openCart(){
  if(!cart.length){
    alert('Your cart is empty.');
    return;
  }
  const lines=cart.map(p=>p.name+' x '+p.qty+' — '+p.price).join('\n');
  const msg=encodeURIComponent('Hello FURBO Furniture, I would like to order:\n'+lines);
  window.open('https://wa.me/'+WHATSAPP+'?text='+msg,'_blank');
}
updateCart();
