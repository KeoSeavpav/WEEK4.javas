let numbers=[5,12,8,130,44];
let num=numbers.slice(1,4);
console.log(num);
const result=numbers.filter(checknumber);
function checknumber(numbers){
    return numbers >10;
}
console.log(result);