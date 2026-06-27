// JavaScript Document
function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
	 document.getElementById("overlay").classList.toggle("active");
}
function filterProducts(type){

    const products = document.querySelectorAll(".product");

    products.forEach(product => {
	
        // hiện tất cả
        if(type === "all"){
            product.style.display = "block";
        }

        // hiện đúng loại
        else if(product.classList.contains(type)){
            product.style.display = "block";
        }

        // ẩn loại khác
        else{
            product.style.display = "none";
        }

    });

}
let current=null;

function showInfo(card){

let info=document.getElementById("infoBox");
let products=document.getElementById("products");

if(current===card){

info.classList.remove("active");
products.classList.remove("shrink");

current=null;

return;
}

current=card;

document.getElementById("img").src=
card.querySelector("img").src;

document.getElementById("name").innerHTML=
card.dataset.name;

document.getElementById("price").innerHTML=
card.dataset.price;

let sizeText = card.dataset.size;
let sizeRow = document.getElementById("size").parentElement;

if(sizeText){
    document.getElementById("size").innerHTML = sizeText;
    sizeRow.style.display = "block";
}else{
    sizeRow.style.display = "none";
}
document.getElementById("desc").innerHTML=
card.dataset.info;

info.classList.add("active");
products.classList.add("shrink");

}
function toggleDropdown(){
    document.getElementById("submenu").classList.toggle("show");
}
document.addEventListener("DOMContentLoaded", function() {
    const btnMuaList = document.querySelectorAll('.mua');

    btnMuaList.forEach(function(btn) {
        btn.addEventListener('click', function(event) {
            event.preventDefault(); 
            event.stopPropagation();

            const productDiv = this.closest('.product');

            if (productDiv) {
                const name = productDiv.dataset.name;
                const priceString = productDiv.dataset.price; 
                const size = productDiv.dataset.size;
                
                const price = parseInt(priceString.replace(/\D/g, '')); 
                const image = productDiv.querySelector('img').src;

              
                const productData = { name, price, image, size };
                localStorage.setItem('selectedProduct', JSON.stringify(productData));

             
                window.location.href = this.getAttribute('href');
            }
        });
    });
});