// function  

// it can be created in two ways
// 1.

//  function greeting(){
//     console.log("meery christmas to all");
//     return 100;
// }

// greeting();  // we write function because we dont need to write one code more than one time here reusibiity factor matters 

// function addnumber(num1,num2,num3)
// {
//     const sum = num1+num2+num3;
//     console.log(sum);
// }

// greeting();

// addnumber(3,4,9);

// function addNumber(num1,num2,num3=0,num4=0){
//     const sum = num1+num2+num3+num4;
//     console.log(sum);
// }
// greeting();
// addnumber(85,96,97,98);

// console.log(greeting());

// function addnumber(...num)   //...num here is rest operator
// {
//     console.log(num);
// }

// function addnumber(...num)
// {
//     let sum = 0;

//     for(let n of num){
//         sum+=n;
//     }
    
//     console.log(sum);
// }

// function addnumber(...num)
// {
//     let sum = 0;

//     for(let n of num){
//         sum+=n;
//     }
//     console.log(sum);
// }


// const arr = [10,20,30,40,50];

// const [first,second,...num] = arr;

// console.log(first,second,...num);

// console.log(...num);    // if we give the ...num as it is then only the same arary wikl be given

// console.log(first,second);

// const arr = [10,20,30,40,50];

// const arr2 = [10,83,84,84];

// const ans = [...arr,...arr2];  // spread opertor direct hamare array ya object ko khol ke rakhta he

// console.log(ans);

// console.log(...arr,...arr2);  // rest operator vaha lagta he jaha hame bohot saare value ko catch karna padta he tab hamara rest operator lagta he

// addnumber(3,4);
// addnumber(94,95,93);
// addnumber(8,8,8,7,9);
// addnumber(4,5,6,7,88,9);

// function addNumber(...num){

// ...num is nothing but catch operator
// when their are multiple values comes at that time the rest operator is used
// //     // console.log(num);
//     let sum = 0;
//     for(let n of num){
//         sum+= n;
//     }
//     console.log(sum);
//     // const sum = num1+num2;
//     // console.log(sum);
// }

// addNumber(3,4);
// addNumber(47,15);
// addNumber(73,388,499);
// addNumber(73,388,499,758);

// spread operator
// spread operator free the object and the array 
// const arr =[17,28,38,48];
// const arr2 = [30,30,39,300]

// // const [first,second, ...num ] = arr;
// // console.log(first,second,num);
// const ans =[...arr,...arr2];
// console.log(ans);


// function expression
// const addNumber= function(num1,num2){
//     return num1+num2;
// }
// console.log(addNumber(9,9));


// console.log(addNumber(3,4));

// function addNumber(num1,num2){
//     return num1+num2;
// }
// console.log(addNumber(3,4));

// arrow function  very important related to Javascript and react

// const addNumber = ()=>{
//     console.log("virat kholi");
// }

// addNumber();



// const addnumber = ()=>{
//         console.log("merry christmas");  
//  }
//  addnumber();

// const addnumber = (num1,num2)=>{
//     console.log("hello ji");
//     return num1+num2;
// }

// addnumber();
// console.log(addnumber(98,95));


// let arr = [29,949,93,84];  very important we will study further 
// arr.sort((a,b)=>a-b);
// console.log(arr);


// const addNumber = (num1,num2)=> num1+num2;

// console.log(addNumber(3,4));


// if we have single parameter ,no need of this()

// const addNumber = (num1,num2)=> num1+num2;

// console.log(addNumber(3,4));

// const squareNumber = num=> (num*num);

// console.log(squareNumber(6));

// const greeting = () =>{
//      return {
//         name:"swaraj",
//         age: 19,
//     }
    
//  }

// console.log(greeting());

// const greeting = ()=>{
//     let user = {
//         name:"messi",
//         age:20,
//     }
//     return user;
// }

// console.log(greeting());


// const greeting = () =>({name:"swaraj",age: 19,})    

// console.log(greeting());


//IIFE (Immediately invoked function)

// (function greeting(){
//     console.log("swaraj pakhale");
// })();

// (()=>{
//     console.log("virat kohli");
// })();

// (function greeting(){
//     console.log("messi");
// })();

// (()=>{
//     console.log("Ronlado");
// })();



// Call back Fucntion





// function greet(){
//     console.log("swaraj pakhale is a good boy");
// }

// function dance(){
//     console.log("i am dancing");
// }
// greet();
// dance();


// function meet(callback){
//     console.log("swaraj pakhale is very handsome");
//     //  dance();
//     //  callback();
//     // code hota jisko me executen karta
//     console.log("i have finished meeting");
// }

// meet(greet);
// meet(dance);



// function blinkitOrderPlaced(){
//     console.log("we have started packing your food");
// }

// function ZomatoOrderPlaced(){
//     console.log("we have started preparing your food");
// }

// function payment(amount){
//     console.log('${amount} payment has started initialized');
//     console.log("payment is received");
//     ZomatoOrderPlaced();
// }

// payment(500,ZomatoOrderPlaced);
// payment(300,blinkitOrderPlaced);




















