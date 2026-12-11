import { cart } from "../data/cart.js";

export function UpdateCartQuantity () {
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });
  localStorage.setItem('quantity',JSON.stringify(cartQuantity));
  const element = document.querySelector('.js-cart-quantity');
  if(element){
    element.innerHTML = `${JSON.parse(localStorage.getItem('quantity'))}`;
  }
}