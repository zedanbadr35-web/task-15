const productContainer = document.querySelector("main")
const productId = localStorage.getItem("productId")


function getProduct () {
    if(productId){
        fetch(`https://dummyjson.com/products/${productId}`)
        .then((res)=> res.json())
        .then((data)=>{
          displayproduct(data)
        })
    }
}

function displayproduct(data){
 productContainer.innerHTML =`
  <div class="product-container">
 <div class="product-image">
      <img
        src=${data.images[0]}
        alt=${data.title}
      />
    </div>

    <!-- تفاصيل المنتج -->
    <div class="product-details">
      <span class="badge">In Stock</span>
      <h1 class="product-title">${data.title}</h1>
      <div class="product-price">$${data.price}</div>

      <p class="product-description">
        ${data.description}
      </p>

      <ul class="product-specs">
        <li>Active Noise Cancellation (ANC)</li>
        <li>Up to 30 Hours Battery Life</li>
        <li>Free Shipping & 1-Year Warranty</li>
      </ul>

      <div class="actions">
        <input type="number" value="1" min="1" class="quantity-input" />
        <button class="btn-add">Add to Cart</button>
      </div>

      <a href="./index.html" class="btn-back">← Back to Products</a>
    </div>
    </div>
 `
}

getProduct ();