const cart = JSON.parse(localStorage.getItem("cart")) ?? []
const proudctConinar = document.querySelector(".container")

function displayProudct(){
    proudctConinar.innerHTML = "";
    cart.forEach((p) => {
    proudctConinar.innerHTML += `
        <div class="proudct d-flex bg-gradient align-items-center gap-9 m-9">
            <img class="w-25 object-fit-cover rounded overflow-hidden" style="height:250px" src="${p.imageUrl}" alt="${p.title}">
            <div class="contant d-flex flex-column gap-4">
                <h2 class ="fs-3xl fw-bold"  >${p.title}</h2>
                <p class ="fs-xl fw-bold" >$${p.price}</p>
            </div>
        </div>
    
    `
      });
}
displayProudct();