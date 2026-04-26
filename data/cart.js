export let cart =JSON.parse(localStorage.getItem('cart'));
if(!cart)
  {
        cart=[]
       
  }
export function cartUpdate(){
let quantity=0;
   
  
   cart.forEach((item)=>{
    quantity+=item.quantity;
   })
   window.document.querySelector('.cart-quantity').innerHTML=quantity;
  console.log(quantity)
  saveToStorage();
}

export function addToCart(productId){
  let matchingItems;
  cart.forEach((item)=>{
    
    if(item.productId===productId){
      matchingItems=item;
      

    }
   })
   if(matchingItems){
    matchingItems.quantity+=1;

   }
   else{
    cart.push({
      productId:productId,
      quantity:1,
      deliveryOptionId:'1'
    })
   }
}
export function updateDeliveryOption(productId,deliveryId){
  let matchingitem;
   cart.forEach((items)=>{
    if(items.productId===productId){
      matchingitem=items;
    }
      
   })
 matchingitem.deliveryOptionId=deliveryId;
   saveToStorage();
   console.log(cart)
   
}




export function removeProduct (productId){
  let newcart=[];
  cart.forEach((item)=>{
    if(item.productId!==productId){
      newcart.push(item);
    }
  })
  cart=newcart;
  console.log(cart);
  saveToStorage();
}
export function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}