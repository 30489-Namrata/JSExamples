const n = parseInt(process.argv[2]);
let fact = 1;
if(isNaN(n) || n < 0){
    console.log("Enter a valid positive integer.");
} else {
    for(let i = 1;i <= n;i++){
        fact *= 1;
    }
    console.log(`Factorial  ${n} is ${fact}`);
}