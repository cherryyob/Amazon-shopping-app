export const deliveryOption=[{
    id:'1',
    deliveryDays:7,
    priceCent:0
},
{
    id:'2',
    deliveryDays:5,
    priceCent:499
},
{
    id:'3',
    deliveryDays:1,
    priceCent:999
}

];
export function getDeliveryOption(cartItem){
    let deliveryOpti;
     deliveryOption.forEach((option)=>{
    
          if(cartItem.deliveryOptionId===option.id){
           deliveryOpti=option;
            
          }
          
         
        });
     return deliveryOpti || deliveryOption[0] ;
}