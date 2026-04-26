
export function formatCorency(priceCents){
    return (priceCents/100).toFixed(2);
}

export function deliveryDate(day){
    const month=new Date();
month.setDate(month.getDate()+day);
const newFormate=month.toLocaleDateString('en-US',{
    weekday:'long',
  month:'long',
  day:'numeric'
});
return newFormate;

}