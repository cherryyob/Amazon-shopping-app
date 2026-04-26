import {cart,saveToStorage} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import {formatCorency} from '../utils/money.js';
import {getDeliveryOption} from '../../data/deliveryOption.js';
import {ordersCart,addOrder} from '../../data/order-data.js'


export function renderPaymentSummry(){
  let totalAmount=0;
  let totalShippingCst=0;
let totalProductInCart=0;
  cart.forEach((cartItem)=>{
    totalProductInCart+=cartItem.quantity;
    const product=getProduct(cartItem.productId);
    totalAmount+=product.priceCents;

    const matchingProduct=getDeliveryOption(cartItem);
    totalShippingCst+=matchingProduct.priceCent;
   
  })

const totalBeforTax=totalAmount+totalShippingCst;
const totalTax=totalBeforTax*10/100;
const totalCents=totalBeforTax+totalTax;
const paymentSummryHTML=`

<div class="payment-summary-title">
  Order Summary
</div>
<div class="payment-summary-row">
  <div>Items (${totalProductInCart}):</div>
    <div class="payment-summary-money">$${formatCorency(totalAmount)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">$${formatCorency(totalShippingCst)}</div>
    </div>

  <div class="payment-summary-row subtotal-row">
  <div>Total before tax:</div>
  <div class="payment-summary-money">$${formatCorency(totalBeforTax)}</div>
  </div>

  <div class="payment-summary-row">
  <div>Estimated tax (10%):</div>
  <div class="payment-summary-money">$${formatCorency(totalTax)}</div>
  </div>

  <div class="payment-summary-row total-row">
  <div>Order total:</div>
  <div class="payment-summary-money">$${formatCorency(totalCents)}</div>
  </div>

  <button class="place-order-button button-primary js-order-place">
  Place your order
</button>

`
window.document.querySelector('.js-payment-summry').innerHTML=paymentSummryHTML;
document.querySelector('.js-order-place')
.addEventListener('click', ()=>{
console.log(cart)
cart.forEach((order)=>{
 addOrder(order)
})


window.location.href='orders.html'
console.log(ordersCart)
console.log(cart)
});
}