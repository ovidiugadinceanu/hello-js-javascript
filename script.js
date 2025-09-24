// Console & Alert

// console.log(`Hello World`);
// alert("Hello World- Alert!")

// Write the hour

// // let now = new Date();
// // let hours = now.getHours()
// console.log(`ora este: `,new Date().getHours())

// Sum 2 numbers

// let number1 = prompt(`Enter number 1:`);
// // let number2 = prompt(`Enter number 2:`);
// // let sum = Number(number1) + Number(number2);
// // alert(sum);

// Validate the input

// if(isNaN(Number(number1))){
//   alert(`error for the first input`);
// }else{
//   let number2 = prompt(`Enter number 2:`);
//   if(isNaN(Number(number2))){
//     alert(`error for the second input`);
//   }else{
//     let sum = Number(number1) + Number(number2);
//     alert(`Suma este: ` + sum);
//   }
// }

// Write each letter of a word

// let arr = prompt(`Enter word: `)
// for(let i=0; i< arr.length; i++){
//   console.log(arr[i])
// }

// Get the number of letters in a word

// let string = prompt(`Enter a word: `)
// let length = 0;
// for(let i=0; i<string.length; i++){
//   if(string[i] != ` `){
//     // lenght++
//     length = length + 1
//   }
// }
//   console.log(length)

// Write the reverse of word

// let reverse = `` ;
// let string = prompt(`Enter a word` )
// for(let i=string.length-1; i>= 0; i--){
//     reverse = reverse + string[i]
// }
//  console.log(reverse)

// Sum of odd numbers

let number = prompt("Enter a number: ");
let sum = 0;
for (let i = 1; i <= number; i++) {
  // sum = sum + i;
  if (i % 2 == 1) {
    sum += i;
  } else {
    console.log("invalid number");
  }
}
console.log(sum);

// COMMENTS

// let arr = [`a`,2,3,`b`,5,6,7,`c`]
// for(let i=0; i< arr.length; i++){
//   console.log(arr[i])
// }

// i++  i=i+1

// for(let i=arr.length-1;i>=0;i--){
//   console.log(arr[i])
// }

// >
// <
// >=
// <=
// ==
// !=

// console.log(string.split(``).reverse().join('')) scurtatura

// let number = 6
// let sum= 0
// for(let i = 1; i<=number;i=i+2){
//   // sum = sum + i;
//  if(i%2==1) {
//   sum += i;
// }
// }
// console.log(sum)
