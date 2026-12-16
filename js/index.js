// var name = window.prompt("Enter Your Name: ");
// var age =+ window.prompt("Enter Your Age: ");
// var yearOfBorn= 2026 - age ;
// console.log(`Hello ${name}! You are ${age} years old and you were born around ${yearOfBorn}`);



// var egy = + window.prompt("Enter the amount you want to convert:")
// var usd = egy / 47.22;
// var eur = egy / 54.35;
// var gbp = egy / 61.95;
// console.log(`${egy} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`)



// var num = + window.prompt("Enter a number: ");
// if (num % 2 === 0) {
//     console.log(`${num} is an even number`)
// } else {
//     console.log(`${num} is an odd number`)
// }



// var hour =+ window.prompt('Enter the clock: ')
// if ( hour <= 11) {
//     console.log(`Good morning!`)
// } else if (hour <= 17) { 
//     console.log(`Good afternoon!`)
// } else if ( hour <= 23) { 
//     console.log(`Good evening!`)
// }



// var score1 = + window.prompt('Enter score 1');
// var score2 = + window.prompt('Enter score 2');
// var score3 = + window.prompt('Enter score 3');
// var average = (score1 + score2 + score3) / 3;
// if (average >= 50){
//     console.log(`Average: ${average}, Status: Pass`)
// }else{
//     console.log(`Average: ${average}, Status: fail`)
// }



// var num1 = + window.prompt("Enter first Number : ")
// var num2 = + window.prompt("Enter second Number : ")
// var opr = window.prompt("Enter operator: ")
// var result;
// if (opr == "+") {
//     result = num1 + num2;
// } else if (opr == "-") {
//     result = num1 - num2;
// } else if (opr == "*") {
//     result = num1 * num2;
// } else if (opr == "/") {
//     result = num1 / num2;
// }
// console.log(`${num1}${opr}${num2}=${result}`);



// var num = + window.prompt("Enter Number:");
// for (var i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`)
// }



// for(var i=1 ; i<=10 ;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }



// var x = 1;
// for(var i=5 ; i>=1 ;i--){
//     x= i *x ;
// }
// console.log(x)



// var n =0;
// while(n*n<50){
//  n++
// }
// console.log(n)



// var num1 = + window.prompt('Enter num1')
// var num2 = + window.prompt('Enter num2')
// var x;
// x = num1;
// num1 = num2;
// num2 = x;
// console.log(`After Swapping: num1=${num1}, num2=${num2}`)



// age = + window.prompt('Enter your age:');
// hasTicket = window.prompt('Do you have ticket? (yes/no)');
// if (hasTicket === "yes" ) {
//     hasTicket = true;
// }else {
//     hasTicket = false;
// }
// if (age >= 18 || hasTicket === true ) {
//     console.log('Access granted: true');
// } else {
//     console.log('Access granted: false');
// }



// var a = + window.prompt('Enter a number')
// var b = + window.prompt('Enter a number')
// var c = + window.prompt('Enter a number')

// if(a>b && a>c){
//     console.log(`Largest number is: ${a}`)
// }else if(b>a && b>c ){
//     console.log(`Largest number is: ${b}`)
// }else if(c>a &&  c>b){
//     console.log(`Largest number is: ${c}`)
// }



// var w = + window.prompt("Enter your weight:");
// var h = + window.prompt("Enter your height:");
// var bmi = w / (h ** 2);
// if (bmi < 18.5) {

//     console.log(`BMI: ${bmi} - Underweight weight`)
// } else if (bmi <= 24.9) {

//     console.log(`BMI: ${bmi} - Normal weight`)
// } else if (bmi <= 29.9) {

//     console.log(`BMI: ${bmi} - Overweight weight`)
// } else if (bmi >= 30) {

//     console.log(`BMI: ${bmi} - Obese weight`)
// }



// var amount = + window.prompt("Enter purchase amount:")
// var tax = amount * 0.10;
// var discount = 0;
// if (amount > 100) {
//     discount = 0.05;
//     discount = discount * amount;
// }
// console.log(`Subtotal: ${amount}, Tax: ${tax}, Discount: ${discount}, Final: ${amount + tax - discount}`);



// var opr = + window.prompt("Enter(1:Balance, 2:Withdraw, 3:Deposit)")
// var amount;
// var curBalance = + window.prompt("Enter you current balance: ")
// if (opr == 1) {
//     console.log(`Your balance is: $${curBalance}`)
// } else if (opr == 2) {
//     var amount = + window.prompt("Enter amount: ")
//     console.log(`Withdraw $${amount}. New balance: $${curBalance - amount}`)
// } else if (opr == 3) {
//     var amount = + window.prompt("Enter amount: ")
//     console.log(`Deposited $${amount}. New balance: $${curBalance + amount}`)
// }



// for (var i = 1; i <= 100; i++) {
//     if (i % 5 == 0 && i % 3 == 0) {
//         console.log('FizzBuzz')
//     } else if (i % 3 == 0) {
//         console.log('Fizz')
//     } else if (i % 5 == 0) {
//         console.log('Buzz')
//     } else {
//         console.log(i)
//     }
// }



// var num = + window.prompt("Enter number of rows:")
// for (var i = 1; i <= num; i++) {
//     for (var x=1; x <= i; x++) {
//         console.log(`*`)
//     }
//     console.log('\n')
// }



// var num = + window.prompt("Enter number:")
// var sum = 0;
// var digit = 0;
// for (var i = 0; num >0 ; i++) {
//     digit = num % 10;
//     sum = sum + digit
//     num = (num / 10) - (digit / 10)    
// }
// console.log(sum)