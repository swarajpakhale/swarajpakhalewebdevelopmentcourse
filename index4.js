// Array .js

// let marks1 = 100;
// let marks2 = 96;
// let marks3 = 100;
// let marks4 = 96;
// let marks5 = 100;
// let marks6 = 96;

// let marks1 = 100;
// let marks2 = 95;
// let marks3 = 92;
// let marks4 = 94;
// let marks6 = 93;

// let marks = [100,85,75,84,48];

// console.log(marks);
// console.log(marks.length);   // imoportant for having the length the  of the array 


// console.log(marks1,marks2,marks3,marks4,marks5);

// let marks = [100,82,94,98,85];

// console.log(marks.length);

// let arr = [100,34,"swaraj",true];

// arr[2] = 94;
// console.log(arr[2]);
// console.log(typeof arr[2]);


// let arr =[199,93,"swaraj",true];

// console.log(arr[2]);

// console.log(typeof arr);

// // insert element at end

// push
// arr.push(99);
// arr.push("strike");
// console.log(arr);
// arr[1] = 90;
// console.log(arr);

// //delete element at from end
// arr.pop();
// // arr.pop("strike");
// console.log(arr);


// let arr =[199,93,"swaraj",true];

// for inserting element
// arr.unshift(19);
// arr.unshift(93);
// console.log(arr); 
// arr.unshift(10);

// arr.unshift(94);

// console.log(arr);

// arr.shift();
// arr.shift(94);
// console.log(arr);

// let arr =[199,93,84,95,96,99,100];

// for(let i=0;i<arr.length;i++)
// {
//     console.log(arr[i]);
// }


// For of loop

// for(let num of arr)
// {

//     console.log(num);
// }

// let arr =[199,93,97,96,95];
// let arr2 = arr;
// arr2.push(30);
// console.log(arr);   // objects are copy by reference 

// primitive data data ko copy karta he 

// preimitive data are simple copy by value
// non primitive copy references

// object also copy refernces = Non prmitive by reference

// const arr =[199,93,97,96,95];
// const arr2 = arr.slice(2,4); // when the new arr is their then their will changes occur
// console.log(arr2);  // when the arr is original no changes will occur

// const arr3 = arr.splice(1,3,"swaraj",99);
// console.log(arr);


// major difference between slice and splice

//  splice me hum hamare original array me changes karte he

// usko trim out karte he hatha dete he

// slice me hum us portion ko hatha dete he lekin original array me changes nahi karte he

// use Array.concat to merge two array in one array

// const arr = [10,30,20];
// const arr2 = [93,84,97,"swaraj",true];
// const arr4 = [96,858,585,8458];
// arr.push(30);
 
// const arr3 = arr.concat(arr2,arr);  // concat returns the original array

// console.log(arr3);


// // spread operator

// const arr = [10,30,20];
// const arr2 = [93,84,97,"swaraj",true];
// const arr4 = [96,858,585,8458];
// const arr3 = [...arr,...arr2,...arr4];
// console.log(arr3);

// const names = ["Alice","Bob","Charlie"];

// // console.log(names.toString());

// // console.log(names.join("-"));

// console.log(names.lastIndexOf("Bob"));
// console.log(names.includes("Al"));

// const names = ["virat","Rohit","swaraj","messi","ronaldo"];
// // names.sort();

// names.reverse();
// console.log(names);  // By using the ASCII table the charcters are sorted
 

// const arr = [100,93,94,594,"messi"];  // it sort on the basis of character 

// arr.sort((a,b) =>a-b);     

//ascending order

// arr.sort((a,b) =>b-a);

// //descending order

// console.log(arr);   // herevthe data are in teh heterongeneous form


// const arr2 = [94,84,84,"virat",95.6,true];
// arr2.name = "dbsfu";

// const arr4 = [954,94,72,95,"kjshf"];

// console.log(arr2);

// const a = [97,97,95,95,"rohit sharma"];

// a.sort((a,b) =>a-b);

// console.log(a);

// a = 20;
// b = 30;
// console.log(a,b);

//  -ve : pehle a ayenga fr b ayenga 

//  +ve : pehle b ayenga fr a ayenga

// const arr = [97,83,84[86,95[40,59,44],96],99];   // 3 dimensional array

// const a = arr.flat(Infinity);
// console.log(arr[1]);


// const a = [10,309,9.3,"rohit sharma",true];
// a.name = "messi";
// console.log(a);

// so here the conclusion comes that array is not array in javascript it is object














































































