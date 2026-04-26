import {renderPaymentSummry} from '../script/checkout/paymentSummry.js';
import {renderOrderSummry} from '../script/checkout/orderSummry.js';
//import '../data/backend-practice.js';
import { loadProducts} from '../data/products.js';


new Promise((resolve)=>{
    loadProducts(()=>{
         resolve();
    });
   
}).then(()=>{
    renderOrderSummry();
    renderPaymentSummry();
})


/*
loadProducts(()=>{
renderOrderSummry();

renderPaymentSummry();
})
*/
