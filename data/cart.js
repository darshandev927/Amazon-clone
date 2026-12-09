export let cart = [
  {
  productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
  quantity : 2
},{
  productId : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
  quantity : 1
}
];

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
  console.log(cart);
}

export function removeFromCart (productId) {
  let temp = [];
  cart.forEach(item => {
    if (item.productId !== productId){
      temp.push(item);
    }
  });
  cart = temp;
}
console.log(cart);






