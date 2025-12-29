// scope and closure , HOF = HIGHER ORDER FUNCTION

// global scope can be access by anybody in any block
// functional scope-> Accesible to only that function
// Block level scope->Accessible only to that block
// let a = 10;
// const b =20;
// console.log(b);

// function greet(){
//     console.log(a);
//     console.log(b);
// }

// // In this code anybody can access a and b because they can use globally

// greet();


// if(true){
//     console.log(b);
//     var e = 90;
//     // console.log(e);     
// }
// console.log(e);

// function greet1(){
//     let c = 30;
//     console.log(c); 
//     var e = 90;
//     console.log(e);                    

// }
// // console.log(e);                    

// greet1();
// // console.log(b);



// let global = 30;
// console.log(global);

// function greet(){

//     let global  = 40;
//     function meet(){
//         let global = 93;
//         console.log(global);
//     }
//     meet();

//     console.log(global);
// }
// greet();


// function createCounter(){

//     function increment(){

//     console.log("I am increment function");
//     // return  98;
//     }

//     return increment;

// }

// const count = createCounter();
// count();
// // console.log(count);


// function createCounter(){

//     let count = 0;
//     function increment(){

//      count++;
//      return count;
//     // console.log("I am increment function");
//     // // return  98;
//     }

//     return increment;
// }

// const counter = createCounter();
// console.log(counter());
// console.log(counter());
// console.log(counter());
// it is possible because of closure.

// CLOSURE : A function that remembers variables from its outer scope even after the outer function has finished executing

// let balance = 500;

// balance+="swaraj";
// console.log(balance);

// let user = {
//     balance : 84293,
//     deposit: function(amount){
//         if(typeof amount==="number" && amount>0){
//         this.balance+=amount;
//         return this.balance;
//         }
//     },
//     withdraw: function(amount){
//         if(typeof amount==="number" && amount>0 && this.balance>=amount){
//         this.balance+=amount;
//         return this.balance;
//         }
//     },
//     getBalance:function(){
//         return this.balance;
//     }
// }
// user.balance = "swaraj";
// console.log(user.getBalance());
// console.log(user.deposit(3489593));


// function createBankAccount(){
//     let balance = 98534;

//     const user = {
//     balance : 84293,

//     deposit: function(amount){
//         if(typeof amount==="number" && amount>0){
//         balance+=amount;
//         return this.balance;
//         }
//     },
//     withdraw: function(amount){
//         if(typeof amount==="number" && amount>0 && this.balance>=amount){
//         balance+=amount;
//         return balance;
//         }
//     },
//     getBalance:function(){
//         return balance;
//     }

// }

// return user;

// }

// const customer = createBankAccount();
// console.log(customer.getBalance());
// console.log(customer.withdraw(394539));


// // user.balance = "swaraj";
// // console.log(user.getBalance());
// // console.log(user.deposit(3489593));


// // Higher Order Function

// function double(value){

//     return function execute(num){
//         // console.log("hello");
//         return num*value;
//     }
//     // return execute;
// }

// const n = double(20)(5);
// console.log(n);
































