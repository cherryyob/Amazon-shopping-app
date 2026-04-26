export let ordersCart=JSON.parse(localStorage.getItem('orders')) || [];


export function addOrder(order){
  ordersCart=[]
ordersCart.unshift(order);

saveToStorage();
}

function saveToStorage(){
  localStorage.setItem('orders',JSON.stringify(ordersCart));

}