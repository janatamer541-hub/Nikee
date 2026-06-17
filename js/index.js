
/* to select elements  */

let carousel= document.querySelector("#SC-carousel") 
nextSliderBtn= carousel.querySelector(" button.next"),
prevSliderBtn= carousel.querySelector(" button.prev"),
carouselSlides=carousel.querySelectorAll(" .sc-carousel-item"),
navEle = document.querySelector("nav"),
heightOfNav = navEle.clientHeight,
correctImgs = document.querySelectorAll("section .title img"),
navLinks= navEle.querySelectorAll(".nav-Link"),
loadingPageEle=document.querySelector("#LoadingPage"),
popupBoxes= document.querySelectorAll(".popup .box"),
latestcontentEle = document.querySelector("#Latest .content"),
featurescontentEle = document.querySelector("#feature .content .row"),
productCart=[];

if (localStorage.getItem("productCart")==null){
    updateLocalStorage();
}else{
   productCart = JSON.parse(localStorage.getItem("productCart"));
}




/* when we click to button of next it remove active then put it on next slide  */
nextSliderBtn.addEventListener("click",function(){
let currentSlide = carousel.querySelector(".sc-carousel-item.active"),
    nextSlide = currentSlide.nextElementSibling?? carousel.querySelector(".sc-carousel-item:first-child"),
currentColorName = nextSlide.dataset.colorName;

changeMainColor(currentColorName)
currentSlide.classList.remove("active");
 nextSlide.classList.add("active");
});

/* when we click to button of prev it remove active then put it on prev slide  */

prevSliderBtn.addEventListener("click",function(){
let currentSlide = carousel.querySelector(".sc-carousel-item.active"),
    prevSlide = currentSlide.previousElementSibling?? carousel.querySelector(".sc-carousel-item:last-child"),
currentColorName = prevSlide.dataset.colorName;
/* change color of slide */
changeMainColor(currentColorName);

currentSlide.classList.remove("active");
 prevSlide.classList.add("active");
});


/* when i click do reload the animation appeare  */

window.addEventListener("DOMContentLoaded",function(e){
    carouselSlides[0].classList.add("active");
loadingPageEle.classList.add("hide");
/* this.setTimeout(function(e){
loadingPageEle.classList.add("d-none");

} ,1000 ) */

});



/* if i scrolled it becomes deffrient color to Navbar */
window.addEventListener("scroll",function(e){
if(window.scrollY>heightOfNav){
navEle.classList.add("scrolled");
}else{
navEle.classList.remove("scrolled")
}
});

/*  */
navLinks.forEach(function (navLink){
navLinks.addEventListener("click",function(e){
    e.preventDefault();
let oldLinkEle= navEle.querySelector(".nav-link.active"),
sectionId=navLink.getAttribute("href"),
CurrentSectionEle= document.querySelector(`${sectionId}`),
topOfCurrentSection=CurrentSectionEle.offsetTop ;

oldLinkEle.classList.remove("active")
navLink.classList.add("active");
window.scrollTo({
    top:topOfCurrentSection - heightOfNav,
    left:0,
    
})

});
})
/* when i click out of boxes it close  */
popupBoxes.forEach(function(popupBox){
    popupBox.addEventListener("click",function(e){

        e.stopPropagation();
    })
})
/* we take all values of least in shoesjs and make loop to show them in creative way */
latest.forEach(function(product){
    let isProductIntoCart =productCart.find((item) => item.id == product.id);


latestcontentEle.innerHTML += `<div class="product px-4 py-3 rounded-3 mainBorder mb-3"
     data-product-id="${product.id}"
     data-selected-color="${(isProductIntoCart==undefined)?product.colors[0]: isProductIntoCart.color}"
     data-selected-size="${(isProductIntoCart==undefined)?product.sizes[0]: isProductIntoCart.size}">
        <div class="row">
            <div class="col-lg-6 part1">
                <div class="item">
                    <div class="row">
                    <div class="col-lg-2 box1">
                        <div class="item">
<ul class="list-unstyled d-flex d-lg-block">
${showListImgs(product.images)}
</ul>
                        </div>
                    </div>
                     <div class="col-lg-10 box2">
                        <div class="item">
<div class="selectedImg list-unstyled">
    <li><img src="./images/products/${product.images[0]}" alt="" class="img-fluid"></li>

</div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div class="col-lg-6 part2">
                <div class="item ">
                    <h2 class="mainColor">${product.name}</h2>
                    <p>${product.description}</p>
<div class="d-flex price fw-bold">
    <div class="label me-2 ">
        <h5>Price :</h5>
    </div>
    <div class="value">
    ${showPrice(product.price, product.discount)}
    </div>
</div>
<div class="d-flex size fw-bold">
    <div class="label me-2 ">
        <h5>size :</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListSizes(product.sizes,isProductIntoCart)}
</ul>

</div>
                </div>

                ${prepareCartBtn(isProductIntoCart,product.id)}
            </div>
        </div>
    </div>
</div>`


});


features.forEach(function(product){
 featurescontentEle.innerHTML += `<div class="col-lg-3 product  text-center mb-3 ">
                <div class="item px-3  py-4 rounded-3">
                    <p class="discount">-16%</p>
                    <div class="selectedImg mb-4 ">
                    <img src="./images/products/${product.images[0]}"  class="img-fluid ">
                    </div>
                    <i class="fa-solid fa-magnifying-glass mb-2 rounded-circle " onclick="openProductPopup(${product.id})"></i>
                    <ul class="list-unstyled d-flex justify-content-center ">
${showListImgsLi(product.images)}
                        
                    </ul>
                    <h6>${product.name}</h6>
                    <div class="value">
${showPrice(product.price,product.discount)}
    </div>
                </div>
            </div>`
});

/* productCart.forEach(function(productCart){
let productData = getProduct(productCart.id),
popupCartRowEle= document.querySelector(`.popup[data-popup-name="shop"] .row`);

popupCartRowEle.innerHTML+=`   <div class="col-lg-4 mb-3">
        <div class="item bg-light py-3 px-2 rounded-3">
            <img src="images/products/${productData.images[0]}" alt="" class="img-fluid">
        <h5><abbr title="${productData.name}">${productData.name.slice(0,10)}...</h5>
        

        <div class="d-flex price fw-bold">
    <div class="label me-2 ">
        <h5>Price :</h5>
    </div>
    <div class="value">

   ${showPrice(productData.price, productData.discount)}

</div>
</div>
         <div class="d-flex size fw-bold">
    <div class="label me-2 ">
        <h5>size :</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListSizes([productCart.size])}
</ul>

</div>
                </div>
            <div class="d-flex size fw-bold color">
    <div class="label me-2 ">
        <h5>color:</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListColors([productCart.color])}
</ul>

</div>
                </div>

        <button
class="btn btn-danger"
onclick="removeFromCartPopup(this, ${productData.id})">
Remove
</button>
        </div>
    </div>
`;

}) */
function renderCart(){

    let popupCartRowEle =
    document.querySelector('.popup[data-popup-name="shop"] .row');

    popupCartRowEle.innerHTML = "";

    productCart.forEach(function(productCart){

        let productData = getProduct(productCart.id);

        popupCartRowEle.innerHTML += ` <div class="col-lg-4 mb-3">
        <div class="item bg-light py-3 px-2 rounded-3">
            <img src="images/products/${productData.images[0]}" alt="" class="img-fluid">
        <h5><abbr title="${productData.name}">${productData.name.slice(0,10)}...</h5>
        

        <div class="d-flex price fw-bold">
    <div class="label me-2 ">
        <h5>Price :</h5>
    </div>
    <div class="value">

   ${showPrice(productData.price, productData.discount)}

</div>
</div>
         <div class="d-flex size fw-bold">
    <div class="label me-2 ">
        <h5>size :</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListSizes([productCart.size])}
</ul>

</div>
                </div>
            <div class="d-flex size fw-bold color">
    <div class="label me-2 ">
        <h5>color:</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListColors([productCart.color])}
</ul>

</div>
                </div>

        <button
class="btn btn-danger"
onclick="removeFromCartPopup(this, ${productData.id})">
Remove
</button>
        </div>
    </div>`;
    });

}
renderCart();