// JavaScript Document

function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function filterProducts(type){
    const products = document.querySelectorAll(".product");

    products.forEach(product => {
     
        if(type === "all"){
            product.style.display = "block";
        }
       
        else if(product.classList.contains(type)){
            product.style.display = "block";
        }
    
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

    document.getElementById("img").src= card.querySelector("img").src;
    document.getElementById("name").innerHTML= card.dataset.name;
    document.getElementById("price").innerHTML= card.dataset.price;

    let sizeText = card.dataset.size;
    let sizeRow = document.getElementById("size").parentElement;

    if(sizeText){
        document.getElementById("size").innerHTML = sizeText;
        sizeRow.style.display = "block";
    }else{
        sizeRow.style.display = "none";
    }
    document.getElementById("desc").innerHTML= card.dataset.info;

    info.classList.add("active");
    products.classList.add("shrink");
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

function toggleUserMenu() {
    document.getElementById("user-dropdown").classList.toggle("active");
}


window.addEventListener('click', function(e) {
    const userAccount = document.querySelector('.user-account');
    if (userAccount && !userAccount.contains(e.target)) {
        document.getElementById("user-dropdown").classList.remove("active");
    }
});


document.addEventListener("DOMContentLoaded", function() {
    const userDropdown = document.getElementById("user-dropdown");
    const avatarIcon = document.getElementById("avatar-icon");
    
   const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

   
    if (userDropdown && avatarIcon) {
        if (loggedInUser) {
            
            const firstLetter = loggedInUser.fullname.charAt(0).toUpperCase();
            avatarIcon.textContent = firstLetter;
			
            userDropdown.innerHTML = `
                <span class="welcome-text">Hello, ${loggedInUser.fullname}</span>
                <a href="#" onclick="logoutUser(event)">Log out</a>
            `;
        } else {
            
            avatarIcon.textContent = "👤"; 
            userDropdown.innerHTML = `
                <a href="../taikhoan/dangnhap/dangnhap.html">login</a>
                <a href="../taikhoan/dangki/dangki.html">register</a>
            `;
        }
    }
});
function logoutUser(event) {
    event.preventDefault(); 
    localStorage.removeItem('loggedInUser'); 
    alert("You have successfully logged out!");
    window.location.reload();
}