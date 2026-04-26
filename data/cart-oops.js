
function generateCart(name){
  const carts={
  cartItems:[],
  
   cartUpdate(){
let quantity=0;
   
  
   this.cartItems.forEach((item)=>{
    quantity+=item.quantity;
   })
   window.document.querySelector('.cart-quantity').innerHTML=quantity;
  console.log(quantity)
  saveToStorage();
},

addToCart(productId){
  let matchingItems;
  this.cartItems.forEach((item)=>{
    
    if(item.productId===productId){
      matchingItems=item;
      

    }
   })
   if(matchingItems){
    matchingItems.quantity+=1;

   }
   else{
    this.cartItems.push({
      productId:productId,
      quantity:1,
      deliveryOptionId:'1'
    })
   }
},

updateDeliveryOption(productId,deliveryId){
  let matchingitem;
   this.cartItems.forEach((items)=>{
    if(items.productId===productId){
      matchingitem=items;
    }
      
   })
 matchingitem.deliveryOptionId=deliveryId;
   this.saveToStorage();
   console.log(cart)
   
},

removeProduct (productId){
  let newcart=[];
  this.cartItems.forEach((item)=>{
    if(item.productId!==productId){
      newcart.push(item);
    }
  })
  this.cartItems=newcart;
 
  this.saveToStorage();
},

saveToStorage(){
  localStorage.setItem(name,JSON.stringify(this.cartItems));
}
,
addItemIntoCart(name1){
name1.addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d1');
name1.addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2');
console.log(name1);

}
};
return carts;
}

const carts=generateCart('cart');
carts.addItemIntoCart(carts);
const businessCArt=generateCart('businessCart');
businessCArt.addItemIntoCart(businessCArt);

















