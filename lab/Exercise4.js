let Students = [
{ name: "Alice", score: 85 },
{ name: "Bob", score: 92 },
{ name: "Charlie", score: 78 }
];
let scores = Students.map(Student => {
    if(Student.score >= 80){
        return `${Student.name}:Pass`;
    }else{
       return `${Student.name}:Failed`;
    }

}
 );
console.log(scores);

