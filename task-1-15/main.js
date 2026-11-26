const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 199.99,
    description: "Bluetooth headphones with active noise cancellation, 30-hour battery, and soft memory foam cushions.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    price: 129.50,
    description: "Compact 75% mechanical keyboard with hot-swappable switches, aluminum frame, and RGB backlighting.",
    imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80"
  },
  {
    id: 3,
    title: "Smart Watch",
    price: 149.00,
    description: "Water-resistant smartwatch featuring heart rate monitor, built-in GPS, and a 10-day battery life.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80"
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    price: 79.99,
    description: "Portable waterproof wireless speaker delivering deep bass, 360-degree sound, and 15-hour playtime.",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"
  },
  {
    id: 5,
    title: "Laptop Stand",
    price: 45.00,
    description: "Adjustable anodized aluminum riser built to improve posture and airflow for laptops up to 17 inch.",
    imageUrl: "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=600&q=80"
  },
  {
    id: 6,
    title: "Wireless Mouse",
    price: 59.99,
    description: "Ergonomic wireless mouse with precision sensor, silent clicks, and rechargeable USB-C battery.",
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80"
  }
];
  
const productsrow = document.querySelector(".row");

function displayProducts(){
 products.forEach((p,i)=>{
    productsrow.innerHTML += `
                       <div class="col-12 md:col-6 lg:col-4">
                         <div class="product bg-gradient rounded overflow-hidden ">
                           <img class="w-100 h-100 object-fit-cover" style="height:250px" src="${p.imageUrl}" alt="${p.title}">
                             <div class="content p-4  d-flex flex-column gap-3">
                               <h3 class="fs-3xl">${p.title}</h3>
                               <p>${p.description}</p>
                               <span class="fs-2xl">$${p.price}</span>
                               <button onclick="addToCart(${p.id})" class="btn bg-danger">BUY NOW</button>
                             </div>
                         </div>
                    </div>
    `
 })
    
}
displayProducts();
let cart = JSON.parse(localStorage.getItem("cart")) || []
function addToCart(id){
  const product=products.find((p)=> Number(p.id) === Number(id))
  cart.push(product)
  localStorage.setItem("cart",JSON.stringify(cart))
}
