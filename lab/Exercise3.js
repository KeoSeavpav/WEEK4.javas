let prices = [10,20,30,40];
let discountedPrices = prices.map(prices => (prices*80)/100);
console.log(discountedPrices);
discountedPrices.forEach(discounted);
function discounted(item,index,arr){
    console.log("Discounted Prices :"+arr[index] );
}
