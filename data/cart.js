export let cart =JSON.parse(localStorage.getItem('select')) ;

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
  saveToStorage();
}

export function removeFromCart (productId) {
  let temp = [];
  cart.forEach(item => {
    if (item.productId !== productId){
      temp.push(item);
    }
  });
  cart = temp;
  saveToStorage();
}

export function saveToStorage (quantity) {
  localStorage.setItem('select',JSON.stringify(cart));
  localStorage.setItem('quantity', JSON.stringify(quantity));
}






