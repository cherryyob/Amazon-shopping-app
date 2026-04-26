class Cart{
  cartItems=[];

    cartUpdate(){
        let quantity=0;
      
      
      this.cartItems.forEach((item)=>{
        quantity+=item.quantity;
      })
      window.document.querySelector('.cart-quantity').innerHTML=quantity;
      console.log(quantity)
      this.saveToStorage();
}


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
}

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
   
}
removeProduct (productId){
  let newcart=[];
  this.cartItems.forEach((item)=>{
    if(item.productId!==productId){
      newcart.push(item);
    }
  })
  this.cartItems=newcart;
 
  this.saveToStorage();
}
saveToStorage(){
  localStorage.setItem(name,JSON.stringify(this.cartItems));
}
addItemIntoCart(name1){
name1.addToCart('5');
name1.addToCart('2');
console.log(name1);

}

}

const kk=new Cart();
const bb=new Cart();






  
 









kk.addItemIntoCart(kk);
bb.addItemIntoCart(bb);

















