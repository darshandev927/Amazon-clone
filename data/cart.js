export let cart = [];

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
}

function UpdateCartQuantity () {
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = `${cartQuantity}`;
}

