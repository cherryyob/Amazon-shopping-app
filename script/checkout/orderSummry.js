
import {cart,removeProduct,updateDeliveryOption} from '../../data/cart.js';
import {products} from '../../data/products.js';
import {formatCorency,deliveryDate} from '../utils/money.js';
import {deliveryOption} from '../../data/deliveryOption.js';
import {getProduct} from '../../data/products.js';
import {renderPaymentSummry} from '../../script/checkout/paymentSummry.js'


let deliveryHtml;
let date='';





export function renderOrderSummry(){
  let cartSummryHtml;
let headerQuantity=0;

  cart.forEach(item =>{
    headerQuantity+=item.quantity;
     
     deliveryOption.forEach((option)=>{

      if(item.deliveryOptionId===option.id){
        date=deliveryDate(option.deliveryDays);
      }
    });


      const matchingItems=getProduct(item.productId);

    cartSummryHtml+=` 
    <div class="cart-item-container js-item-container-${matchingItems.id}">
      <div class="delivery-date">
        Delivery date: ${date}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
        src="${matchingItems.image}">

        <div class="cart-item-details">
          <div class="product-name">
          ${matchingItems.name}
        </div>
        <div class="product-price">
          $${formatCorency(matchingItems.priceCents)}
        </div>
      <div class="product-quantity">
        <span>
          Quantity: <span class="quantity-label">${item.quantity}</span>
        </span>
        <span class="update-quantity-link link-primary">
         Update
        </span>
        <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingItems.id}">
          Delete
        </span>
      </div>
    </div>

<div class="delivery-options">
<div class="delivery-options-title">
Choose a delivery option:
</div>
${deliveryDateCalculation(matchingItems,item)}                
</div>
</div>
</div>

    `;

    window.document.querySelector('.js-order-summry').innerHTML=cartSummryHtml;

  });

  document.querySelector('.return-to-home-link').innerHTML=`${headerQuantity} items`;

  window.document.querySelectorAll('.js-delete-link').forEach((link) =>{
  link.addEventListener('click',()=>{
  removeProduct(link.dataset.productId);
  window.document.querySelector(`.js-item-container-${link.dataset.productId}`).remove();
  renderOrderSummry();
  renderPaymentSummry();
  })
  })

  window.document.querySelectorAll('.js-delivery-option').forEach((element) =>{
    element.addEventListener('click', ()=>{
      const {productId,deliveryOptionId} = element.dataset;
  console.log(deliveryOptionId,productId);
        updateDeliveryOption(productId,deliveryOptionId);
        renderOrderSummry();
        renderPaymentSummry();
        
    })
  });

  function deliveryDateCalculation(matchingItems,cartItem){
    
    deliveryHtml='';
      deliveryOption.forEach((deliveryOption)=>{
        let isChecked=deliveryOption.id===cartItem.deliveryOptionId;
        
        
        const priceString=deliveryOption.priceCent===0
        ? 'FREE'
        : `$${formatCorency(deliveryOption.priceCent)}`;

        const date= deliveryDate(deliveryOption.deliveryDays);
    
      deliveryHtml+=`
          <div class="delivery-option js-delivery-option" 
          data-product-id="${matchingItems.id}" data-delivery-option-id="${deliveryOption.id}">
            <input  type="radio" ${isChecked ? 'checked' :''}
              class="delivery-option-input"
              name="delivery-option-${matchingItems.id}">
            <div>
              <div class="delivery-option-date">
                ${date}
              </div>
              <div class="delivery-option-price">
                ${priceString} Shipping
              </div>
            </div>
          </div>
              `
      })
                return deliveryHtml;
    }

}

export function ab(){
  console.log('this is ordersum');
}