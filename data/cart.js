export let cart = JSON.parse(localStorage.getItem('cart')) ;

if (!cart) {
  cart = [{
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity : 2,
  },{
    productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity : 2,
  }]
}


export function addToCart(productId) {

  let matchingId ;

  cart.forEach((item) => {
    if(item.productId === productId){
      matchingId = item;
    }
  });

  let quantity;
  quantity = document.querySelector(`.js-quantity-selector-${productId}`).value;

  if(matchingId) {
    matchingId.quantity += Number(quantity);     
  }else {
    cart.push({
      productId : productId,
      quantity:  Number(quantity)
    })
  }
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function removeFromCart (productId) {
  let temp = [];
  cart.forEach(item => {
    if (item.productId !== productId){
      temp.push(item);
    }
  });
  cart = temp;
  localStorage.setItem('cart',JSON.stringify(cart));
}







