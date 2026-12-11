// Define
const items = ["sword", "shield", "armor", "boots"];
const numbers = [1, 3, 5, 9, 4];
let randomNumbers =[];
let y0=0;
let y1=0;
let y2=0;
let y3=0;
let y4=0;
let y5=0;
let y6=0;
let y7=0;
let y8=0;
let y9=0;
let y10=0;
let ysum=0;

/*
for(let i = 1; i <= 10; i++) {
  x = Math.floor(Math.random() * 11)
  console.log(x)
} */

// Tilldelar Arrayen
for(let i = 1; i <= 10000; i++) {
  x= Math.floor(Math.random() * 11)
randomNumbers.push(x);
}
// Räknar antalet av talen 0 till 9
for(let i = 0; i <= 10000; i++) {
  y=randomNumbers[i];
  if(y === 1 ) {
    y1 = y1 + 1;
  }
    else if(y === 2 ) {
      y2=y2+1;
    }
    else if(y === 3) {
      y3=y3+1;
    }
    else if(y === 4) {
      y4=y4+1;
    }
    else if(y === 5) {
      y5=y5+1;
    }
    else if(y === 6) {
      y6=y6+1;
    }
    else if(y === 7) {
      y7=y7+1;
    }
    else if(y === 8) {
      y8=y8+1;
    }
    else if(y === 9) {
      y9=y9+1;
    }
    else if(y === 10) {
      y10=y10+1;
    }
    else if(y === 0) {
      y0=y0+1;
    }
  }
ysum=y0+y1+y2+y3+y4+y5+y6+y7+y8+y9+y10;

console.log( "I rolled 0 a total of " , y0 , " times.");
console.log( "I rolled 1 a total of " , y1 , " times.");
console.log( "I rolled 2 a total of " , y2 , " times.");
console.log( "I rolled 3 a total of " , y3 , " times.");
console.log( "I rolled 4 a total of " , y4 , " times.");
console.log( "I rolled 5 a total of " , y5 , " times.");
console.log( "I rolled 6 a total of " , y6 , " times.");
console.log( "I rolled 7 a total of " , y7 , " times.");
console.log( "I rolled 8 a total of " , y8 , " times.");
console.log( "I rolled 9 a total of " , y9 , " times.");
console.log( "I rolled 10 a total of " , y10 , " times.");
console.log("Antal rolled " , ysum, " times")
