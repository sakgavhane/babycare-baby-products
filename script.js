const products = [
 {id:1,name:"Cloud-soft Baby Diapers",category:"Diapers",price:699,age:"0–12 months",tag:"Bestseller",desc:"Gentle, absorbent everyday comfort.",image:"https://images.unsplash.com/photo-1604917877934-07d8d248d396?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Little Hug Bottle Set",category:"Feeding",price:549,age:"0+ months",tag:"Parent pick",desc:"A handy feeding-time companion.",image:"https://images.unsplash.com/photo-1600788886242-5c96aabe3757?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Snuggle Cotton Onesie",category:"Clothing",price:399,age:"3–12 months",tag:"Soft cotton",desc:"An easy, comfy everyday outfit.",image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Dreamy Nursery Blanket",category:"Nursery",price:899,age:"0+ months",tag:"Cozy pick",desc:"A soft layer for quiet moments.",image:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Tiny Toes Booties",category:"Clothing",price:249,age:"0–6 months",tag:"Sweet pick",desc:"Little booties for tiny feet.",image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Feeding Time Bib Set",category:"Feeding",price:299,age:"3+ months",tag:"Everyday essential",desc:"A practical helper for mealtimes.",image:"https://images.unsplash.com/photo-1600788886242-5c96aabe3757?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Cuddle & Play Soft Toy",category:"Nursery",price:499,age:"0+ months",tag:"Little joy",desc:"A cuddly friend for playtime.",image:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Mama Comfort Pillow",category:"Maternity",price:1199,age:"For mothers",tag:"For mama",desc:"Extra comfort for rest and relaxation.",image:"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80"}
];
let cart = JSON.parse(localStorage.getItem("babycareCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("babycareWishlist") || "[]");
const $ = id => document.getElementById(id);
const rupees = value => "₹" + value.toLocaleString("en-IN");
function saveState(){localStorage.setItem("babycareCart",JSON.stringify(cart));localStorage.setItem("babycareWishlist",JSON.stringify(wishlist));}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200);}
function renderProducts(){
 const search=$("searchInput").value.trim().toLowerCase(), category=$("categoryFilter").value, sort=$("sortFilter").value;
 let shown=products.filter(p=>(category==="All"||p.category===category)&&(p.name.toLowerCase().includes(search)||p.desc.toLowerCase().includes(search)||p.category.toLowerCase().includes(search)));
 if(sort==="low")shown.sort((a,b)=>a.price-b.price);if(sort==="high")shown.sort((a,b)=>b.price-a.price);
 $("productCount").textContent=shown.length+" lovely find"+(shown.length===1?"":"s");
 $("productGrid").innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category} · ${p.age}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${rupees(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Add to bag</button></div></div></article>`).join(""):'<div class="no-results">No products found. Try another search. ♡</div>';
}
function renderCart(){
 const count=cart.reduce((sum,item)=>sum+item.qty,0),total=cart.reduce((sum,item)=>sum+item.qty*products.find(p=>p.id===item.id).price,0);
 $("cartCount").textContent=count;$("cartSubtotal").textContent=rupees(total);
 $("cartItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><strong>${p.name}</strong><small>${rupees(p.price)}</small><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button><button class="remove-btn" data-remove="${p.id}">Remove</button></div></div><strong>${rupees(p.price*item.qty)}</strong></div>`}).join(""):'<p class="empty-cart">Your bag is waiting for something lovely. ♡</p>';
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveState();renderCart();toast("Added to your little bag ♡");}
function openCart(){$("cartDrawer").classList.add("open");$("overlay").classList.add("show");}
function closePanels(){$("cartDrawer").classList.remove("open");$("overlay").classList.remove("show");$("accountModal").classList.remove("show");$("checkoutModal").classList.remove("show");}
$("productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(Number(add.dataset.add));if(wish){const id=Number(wish.dataset.wish);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];saveState();renderProducts();toast(wishlist.includes(id)?"Saved to wishlist ♡":"Removed from wishlist");}});
$("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const id=Number(q.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);}if(r)cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveState();renderCart();});
$("searchInput").addEventListener("input",renderProducts);$("categoryFilter").addEventListener("change",renderProducts);$("sortFilter").addEventListener("change",renderProducts);
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{$("categoryFilter").value=btn.dataset.category;renderProducts();$("shop").scrollIntoView({behavior:"smooth"});}));
$("cartBtn").addEventListener("click",openCart);$("closeCart").addEventListener("click",closePanels);$("overlay").addEventListener("click",closePanels);
$("accountBtn").addEventListener("click",()=>{$("accountModal").classList.add("show");$("overlay").classList.add("show");});$("closeAccount").addEventListener("click",closePanels);
$("loginForm").addEventListener("submit",e=>{e.preventDefault();$("loginMessage").textContent="Demo sign-in successful! No personal details were saved.";toast("Welcome to BabyCare!");});
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty");return;}const total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);$("checkoutSummary").innerHTML=cart.map(i=>`<div><span>${products.find(p=>p.id===i.id).name} × ${i.qty}</span><strong>${rupees(products.find(p=>p.id===i.id).price*i.qty)}</strong></div>`).join("")+`<hr><div><strong>Total</strong><strong>${rupees(total)}</strong></div>`;$("checkoutModal").classList.add("show");$("cartDrawer").classList.remove("open");});
$("closeCheckout").addEventListener("click",closePanels);
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const orderId="BC"+Date.now().toString().slice(-6);cart=[];saveState();renderCart();closePanels();e.target.reset();toast("Demo order "+orderId+" placed successfully!");});
$("newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("newsletterMessage").textContent="Thank you for joining our little community!";e.target.reset();});
$("contactForm").addEventListener("submit",e=>{e.preventDefault();$("contactMessage").textContent="Thanks! Your demo message has been received.";e.target.reset();});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));$("mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
renderProducts();renderCart();
