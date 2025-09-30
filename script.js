let arr = ['non', 'asal', 'banan', 'olma', 'aziza', 'Gul', 'mashina']
let nbor = []
let nyoq = []
arr.forEach((item)=>{
if(item.includes("n")){
    nbor.push(item)
}else{
    nyoq.push(item)
}
})
console.log(nbor, 'n harfi bor');
console.log(nyoq, 'n harfi yoq');
