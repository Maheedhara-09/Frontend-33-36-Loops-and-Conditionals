// Level 1 – Pure Beginner Practice

// 7. Ask user’s age and check if eligible to vote
// If age >= 18 → “Eligible”, else → “Not eligible”

// let age = Number(prompt("Enter your age: "));
// if (age >= 18) {
//     console.log("Eligible to vote!");
// }
// else {
//     console.log("Not eligible to vote!");
// }

// 8. Print multiplication table of 5
// Use loop to print 5 × 1 to 5 × 10.

// for(let i=0;i<11;i++){
//     console.log(`5*${i}=`+5*i);
// }

// 9. Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.

// let count=0;
// for(let i=1;i<16;i++){
//     if(i>8){
//         count++;
//     }
// }
// console.log("No.s greater than 8: ",count);

// 10. Ask user for password and print access status
// Hardcoded correct password. Compare with user input.

// let password="whatever";
// let userpass=prompt("What's your password");
// if(userpass===null){
//     console.error("You didn't type it!");
// }
// else{
//     if(userpass===password){
//         console.log("matched");
//     }
//     else{
//         console.log("Not matched");
//     }
// }


// Level 2 – Slightly Tougher but Logical

// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// let attempts=0;
// let positive=false;
// let pass="whatever";
// let password=prompt("Type the password");
// attempts++;
// if(password===pass) positive=true;
// while(password!==pass){
//     if(attempts===3){
//         console.error("Account locked");
//         break;
//     }
//     password=prompt("Type the password");
//     if(password===pass) positive=true;
//     attempts++;
// }
// if(positive=true) console.log("Account opened!");

// 12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".

// let word=prompt("Type a word");
// let counter=0;
// while(word!=="stop"){
//     if(word==="yes")counter++;
//     word=prompt("Type a word");
// }
// console.log(`Yes count: ${counter} times`);

// 13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.

// for(let i=1;1<51;i++){
//     if(i%7==0){
//         console.log(`${i}`);
//     }
// }

// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

// let sum=0;
// for(let i=1;i<31;i++){
//     if(i%2==1){
//         sum+=i;
//     }
// }
// console.log(sum);

// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

// let num = +prompt("type a no.:");
// while (num % 2 !== 0) {
//     let num = +prompt("type a no.:");
// }

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.

// let start=+prompt("Enter start no.: ");
// let end=+prompt("Enter end no.: ");
// if(start>end)console.error("Start can't be greater than end");
// for(let i=start;i<=end;i++){
//     console.log(i);
// }

// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

// let counter=0;
// for(let i=1;i<21;i++){
//     if(counter===3) break;
//     if(i%2!==0){
//         console.log(i);
//         counter++;
//     }
// }

// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.

// let counter = 0;
// for (let i = 1; i < 6; i++) {
//     let num = +prompt("no.:");
//     if (num >=0) counter++;
// }
// console.log(counter);

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”
// Displaying ques.txt.

// let bal = 1000;
// let amt = prompt("amount: ");
// if (amt <= bal) {
//     bal -= amt;
//     console.log(`Balance: ${bal}`);
// }
// else {
//     console.log("Insufficient balance");
// }