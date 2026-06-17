/* to change color for slide and its content */
function changeMainColor(colorName){
  let html = document.querySelector("html"),
  newColor = getComputedStyle(html).getPropertyValue(`--${colorName}`),
  currentName = colorName.split("-")[0];
  changeMainImg(currentName, logo, 'logo');
  correctImgs.forEach(function(correctImg){
changeMainImg(currentName, correctImg,"correct");

  })
  html.style.setProperty("--main-color",newColor);

}

/* change the img for every slide   */
function changeMainImg(imgName,imgEle,commonName){
let currentImgSrc = imgEle.src;

imgEle.src = changeSrc(currentImgSrc, `${imgName}-${commonName}.png`);

}
/* to make effect for button read more */
function toggleInfo(btn){
    let info = btn.parentElement.querySelector(".info");

    let button = window.getComputedStyle(info).display;

    if (button === "none"){
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}
/* function toggleInfo() {
  let button = document.getElementById("info");
  
  if (button.style.display === "none") {
    button.style.display = "block";
  } else {
    button.style.display = "none";
  }
} */
/* to open icon of register */
function openPopup(popupName){
  let popupEle = document.querySelector(`.popup[data-popup-name="${popupName}"]`);
popupEle.classList.add("active");


setTimeout(function () {
popupEle.classList.add("show");
  
}, 100);


} 

/* to close icon of register */
function closePopup(){
let currentPopuEle = document.querySelector(".popup.active");
currentPopuEle.classList.remove("show");
setTimeout(function () {
currentPopuEle.classList.remove("active");
  
}, 1000);
} 

/* we put imges in varible and make them take margin bottom except last one then send this function in loop to change images */
function showListImgs (ListImages, FromPopupProduct = false ){


let imagesLi = ``;

ListImages.forEach(function(productImg,index){
imagesLi+=`<li onclick="changeSelectedImg(this, '${productImg}')" class="${(!FromPopupProduct)? 'mainBorder rounded-3':'' }  ${(index !=ListImages.length-1)?" mb-lg-3 me-lg-0 me-2 " :""}"><img src="./images/products/${productImg}" alt="" class="img-fluid"></li>`

});
return imagesLi;
}
/* /////////////////////////////for price */
function showPrice (price, discount){
  return`<span class="mainColor text-decoration-line-through">${price}<sub>$</sub></span>
<span>${(price * (1-discount)).toFixed(2)}<sub>$</sub></span>`;

}
/* sizes  */
function showListSizes(ListSizes, isProductIntoCart){


let sizesLi = ``;

ListSizes.forEach(function(productSize,index){
if(isProductIntoCart == undefined){
    sizesLi+=`<li onclick="changeActive(this); updateSize(this, '${productSize}')" class="me-2 ${(index !=ListSizes.length-1)?" me-2 " :""} mainButton ${(index==0)? `active`:``}">${productSize}</li>`;

}else{
    sizesLi+=`<li onclick="changeActive(this); updateSize(this, '${productSize}')" class="me-2 ${(index !=ListSizes.length-1)?" me-2 " :""} mainButton ${(isProductIntoCart.size== productSize)? `active`:``}">${productSize}</li>`;

}

});
return sizesLi;
}
function showListColors(ListColors, isProductIntoCart){


let colorsLi = ``;

ListColors.forEach(function(productcolor,index){
    if(isProductIntoCart==undefined){
colorsLi+=`<li onclick="changeActive(this); updateColor(this, '${productcolor}')" 
 class="me-2 color ${(index !=ListColors.length-1)?" me-2 " :""} rounded-circle mainButton ${(index==0)? `active`:``}"
 style="background-color:${productcolor};"></li>`;
    }else{
colorsLi+=`<li onclick="changeActive(this); updateColor(this, '${productcolor}')" 
 class="me-2 color ${(index !=ListColors.length-1)?" me-2 " :""} rounded-circle mainButton ${(productcolor==isProductIntoCart.color)? `active`:``}"
 style="background-color:${productcolor};"></li>`;
    }
 

});
return colorsLi;
}
function showListImgsLi(ListImages){


let imagesLi = ``;

ListImages.forEach(function(productImg,index){
 imagesLi+=` 
 <li
  onclick="changeSelectedImg(this,'${productImg}'); changeActive(this);"
  class="${(index !=ListImages.length-1)?" me-2 " :""} mainButton ${(index==0)? `active`:``} rounded-circle  "></li>`;

});
return imagesLi;
}
function changeSrc(mainSrc, newImg){
let mainSrcArr = mainSrc.split('/');
mainSrcArr[mainSrcArr.length -1]= newImg;
return mainSrcArr.join('/');

}
function changeSelectedImg(that, selectedImg){
  let productEle= that.closest('.product'),
    selectedImgEle= productEle.querySelector(".selectedImg img");

    selectedImgEle.src = changeSrc(selectedImgEle.src, selectedImg);
}
function changeActive(that){
that.parentElement.querySelector('.active ').classList.remove('active');
that.classList.add('active');

}
function getProduct(productId){
  return products.find(product=> product.id==productId);
  
}
function openProductPopup(productId){
    
let product= getProduct(productId),
    popupProductBoxEle= document.querySelector('.popup[data-popup-name="product"] .box'),
     isProductIntoCart =productCart.find((item) => item.id == product.id);
    
    
popupProductBoxEle.innerHTML =`<div class="row product"
data-product-id="${product.id}"
data-selected-color="${(isProductIntoCart==undefined)?product.colors[0]: isProductIntoCart.color}"
     data-selected-size="${(isProductIntoCart==undefined)?product.sizes[0]: isProductIntoCart.size}">
    <div class="col-lg-6">
        <div class="item">
            <div class="selectedImg">
<img src="./images/products/${product.images[0]}" alt="" class="img-fluid">
        </div>
        <div class="imgList">
            <ul class="list-unstyled d-flex w-60">
            
                ${showListImgs(product.images,true)}
            </ul>
        </div>
    </div>
    </div>
    <div class="col-lg-6">
        <div class="item"> <h3>${product.name} </h3>
        ${showPrice (product.price, product.discount)}
            <hr>
            <p>
${product.description}
            </p>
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
            <div class="d-flex size fw-bold color">
    <div class="label me-2 ">
        <h5>color:</h5>
    </div>
    <div class="value">
<ul class="list-unstyled d-flex">
   ${showListColors(product.colors,isProductIntoCart)}
</ul>

</div>
                </div>
 ${prepareCartBtn(isProductIntoCart,product.id)}
        </div>
    </div>
</div>`;
 openPopup("product");
}
function addToCart(that, productId){
    let product= getProduct(productId),
    productEle=document.querySelector(`.product[data-product-id='${product.id}']`),
    newOrder = {
        id: product.id,
        color:productEle.getAttribute('data-selected-color'),
        size:productEle.getAttribute('data-selected-size')


    };
    productCart.push(newOrder);
updateLocalStorage();
renderCart();

    toggleCartBtn(that, 'remove');
that.setAttribute('onclick',`removeFromCart(this, ${product.id})`);

}
function removeFromCart(that, productId){
productCart = productCart.filter((product)=>product.id!=productId);
updateLocalStorage();
   renderCart();

    toggleCartBtn(that, 'add');
that.setAttribute('onclick',`addToCart(this, ${productId})`);

}
function toggleCartBtn(btn, status){
if(status == 'add'){
btn.textContent = "Add to Card";
btn.classList.remove('remove');

}else if(status == 'remove'){
btn.textContent = "Remove from Card";
btn.classList.add('remove');


}
}
function updateSize(that, newSize){
let productEle = that.closest(".product");
productEle.setAttribute("data-selected-size", newSize);


    let productId = productEle.dataset.productId;

    let item = productCart.find(
        product => product.id == productId
    );

    if(item){
        item.size = newSize;
        updateLocalStorage();
    }
}

function updateColor(that, newColor){

    let productEle = that.closest(".product");
    productEle.setAttribute("data-selected-color", newColor);

    let productId = productEle.dataset.productId;

    let item = productCart.find(
        product => product.id == productId
    );

    if(item){
        item.color = newColor;
        updateLocalStorage();
    }
}


function updateLocalStorage(){
    
    localStorage.setItem("productCart",JSON.stringify(productCart))
}
function prepareCartBtn(isProductIntoCart,productId){
if(isProductIntoCart == undefined) {
return `<button class="btn mainButton"onclick="addToCart(this, '${productId}')">Add to card</button>`
}else{
return `<button class="btn mainButton remove"onclick="removeFromCart(this, '${productId}')">remove from card</button>`
}
}
      function removeFromCartPopup(that, productId){

    productCart = productCart.filter(
        product => product.id != productId
    );

    updateLocalStorage();

    let cartItem = that.closest(".col-lg-4");
    if(cartItem){
        cartItem.remove();
    }

    toggleCartBtn(that, 'add');
    that.setAttribute(
        'onclick',
        `addToCart(this, ${productId})`
    );
}               





