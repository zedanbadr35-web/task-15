// sellector
const productRow = document.querySelector(" main .row")



// function
function getData(){
    fetch("https://dummyjson.com/products")
    .then((res)=> res.json())
    .then((data)=>{
      displayData(data)
    })
}

function displayData(data){
    const products = data.products;
    products.forEach((p) => {
        productRow.innerHTML += `
           <div class="col-12 md:col-6 lg:col-4">
                         <div class="product bg-gradient rounded overflow-hidden ">
                           <img class="w-100 h-100 object-fit-cover" style="height:250px" src="${p.images[0]}" alt="${p.title}">
                             <div class="content p-4  d-flex flex-column gap-3">
                               <h3 class="fs-3xl">${p.title}</h3>
                               <p>${p.description}</p>
                               <span class="fs-2xl">$${p.price}</span>
                               <a href="./singel.html">
                               <button onclick="getProductId(${p.id})"  class="w-100 btn bg-danger">View</button></a>
                             </div>
                         </div>
                    </div>
        `
    });
}
getData();

function getProductId(id){
    localStorage.setItem("productId" ,JSON.stringify(id));
}


