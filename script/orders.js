import {ordersCart} from '../data/order-data.js';
import {deliveryOption} from '../data/deliveryOption.js';
import {getProduct,loadProducts} from '../data/products.js'
import{formatCorency} from '../script/utils/money.js'
let productDetails;
 let newHtml='';

gettingProduct()

function gettingProduct(){
 
new Promise((resolve)=>{
    loadProducts(()=>{
         resolve();
    });
   
}).then(()=>{

let deliveryCost=0;
  
   
  
ordersCart.forEach((ord)=>{
  productDetails=getProduct(ord.productId);
  deliveryOption.forEach((option)=>{
    if(option.id===ord.deliveryOptionId){
    deliveryCost=formatCorency(option.priceCent+productDetails.priceCents);
    console.log(deliveryCost)
    }
  })
  console.log(ord)
  console.log(ord.productId)
  
  console.log(productDetails)
  



   newHtml+=`<div class="page-title">Your Orders</div>
      <div class="orders-grid">
       <div class="order-container">
          
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>August 12</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${deliveryCost}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${ord.productId}</div>
            </div>
          </div>

          <div class="order-details-grid">
            <div class="product-image-container">
              <img src="${productDetails.image}.jpg">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${productDetails.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: August 15
              </div>
              <div class="product-quantity">
                Quantity: ${ord.quantity}
              </div>
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>            
          </div>
        </div>        
      </div>`
      
      });

   document.querySelector('.main1').innerHTML=newHtml;
})

}

