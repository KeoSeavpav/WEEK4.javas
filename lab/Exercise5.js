let expense = [120,75,300,50];
total=0;
expense.forEach(expenses);

function expenses(item,index,arr){
    console.log("Expenses Record :"+arr[index] );
    total +=item;
}
console.log( "Total Expenses : " +total);
