// object
// key value

// const user = {
//     name:"swaraj",
//     age: "19",
//     emailid: "swarajpakhale@gmail.com",
//     amount:88583
// //     "home address" : "chandrapur";
//  }
// console.log(user.emailid);
// console.log(user.age);
// console.log(user);
// console.log(typeof(user));  // Object stores all the information easily by using key value


// // // crud operation means create read update and delete

// // create

// user.adhar = 84829;
// console.log(user);


// // update

// user.amount = 1000000;
// console.log(user);

// // delete

// delete user.emailid;
// console.log(user);

// console.log(user["name"]);
// console.log(user.age);
// console.log(user["age"]);

// const user = {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale@gmail.com",
//     amount:88583,
// }

// const user2 = user;
// user2.amount = 100000;
// user2.name = "messi";
// console.log(user2);

// console.log(Object.keys(user));  // object.keys and object.values and object.entries are very important
// console.log(Object.values(user));  // we will use all the three very ,much
// console.log(Object.entries(user));


//  for(let keys in user){
//     console.log(keys,user[keys]);
//     console.log(keys);

//  }

// const user = {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale@gmail.com",
//     amount:88583,
// }
// onject ko dectructing karna

// const name = user.name;
// const age = user.age;
// const emailid = user.emailid;
// console.log(name,age,emailid);

// const {name:userName,age:userAge} = user;

// const arr = [10,39,94,930,95];

// const [first,second] = arr;
// console.log(first,second);
// console.log(userName,userAge);

// const user = {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale2@gmail.com",
//     amount:88583,
// }

//for of loop hum  array ke uper laga sagte he

// const temnparr = Object.keys(user);
// console.log(temnparr)
// for(let keys of temnparr)
// {
//     console.log(keys);
// }

// for(let values of Object.values(user)){
//     console.log(values);
// }

// for(let entries of Object.entries(user))
// {
//     console.log(entries);
// }

// for(let values of Object.entries(user))
// {
//     console.log(values);
// }

// console.log(Object.entries(user));

// for(let [Keys, values] of Object.entries(user))
// {
//     console.log(Keys,values);
// }

// const user = 
// {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale2@gmail.com",
//     amount:88583,
//     greeting: function()
//     {
//         console.log(`strike is coming on 18 october ${user.name}`);
//         return 20;
//     }
// }
// const va1 = user2.greeting();
// console.log(va1);

// const user = 
// {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale2@gmail.com",
//     amount:88583,
//     greeting: function()
//     {
//         console.log(`strike is coming on 18 october ${user.name}`); 
//     }
// }

// const va = user2.greeting();
// console.log(va);


// const user = {
//     name :"Messi",
//     account:201
//     // emailid: "swarajpakhale2@gmail.com",
//     // amount:88583,
//     greeting: function()
//     {
//         console.log(`strike is coming on 18 october ${this.name}`);  // here this keyword stores the reference of the User
//         return 20;
//     }
// }

// const user2 = {
//     name:"Messi",
//     account:201
// }

// user2.greeting = user.greeting;

// user2.greeting();

// console.log(user2);
// const va = user.greeting();
// console.log(va);
 
// const user2 = {
//     name:"swaraj",
//     age: 19,
//     emailid: "swarajpakhale2@gmail.com",
//     amount:88583,
//     greeting: function(){
//         console.log("strike is coming on 18 october");
//         return 20;
//     },
//     address: {
//         city : "nagpur",
//         state: "maharashtra",
//     }
// }

// console.log(user2.address);
// const va = user2.greeting();
// console.log(va);
 

// shallow copy

// const user = {...user2};   // here ... is spread operator
// user2.name = "virat kholi";
// user2.address.city = "dwarka";
// console.log(user2);  

//deep copy

// const user2 = structuredClone(user);
// user2.address.city = "dwarka";
// console.log(user); 


// keys hamari string ho sakti he

// string ||symbol

// const sym  = Symbol("id");
// const user = {
//     name1:"virat kholi",
//     age2:19,
//     password:45935,
//     0:100,
//     2:900,
//     [sym]:"virat kholi"
// }
// console.log(user[sym]);

// to find on which mempry allocation an value is stored we have formula (base address + index* size of data type)

// when we will create libraries by our own then we use symbol

// keys and values both are pointers both stor address

// map pointer
// property pointer 
// Elemnet pointer which points to array






















