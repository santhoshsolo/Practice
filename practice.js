// // console.log("Practice.js loaded");
// // console.log("This is a practice file for JavaScript");
// //objiect
// // Objects in JavaScript are reference types, meaning that when you assign an object to a variable
// // let a ={
// //     x:10,
// // }

// // let b = a; // clonig or copying the reference of the object
// // console.log(b);

// b.x = 100;// updating the value of x in object a
// console.log(a);
// console.log(b); 

// // This will show that both a and b refer to the same
// //  object in memory, so changes to b affect a.
// //shallow clone
// let c = {...a} 
// c.x = 200;// Using spread operator to create a shallow clone
// console.log(c);  
// // c.x = 200;
// console.log(c.x); 
// // console.log(c);
// // This will show that c is a new object with its own memory, 
// // so changes to c do not affect a or b.    
// //deep clone  




// let obj = {
//     name: `Solo`,
//     city: `salem`,
//     age: 25,
// }

// let obj2 = {...obj}
// obj2.name = `Santo`;
// console.log(obj);
// console.log(obj2);


// let arr = [1,2,3,4,5,6,7,8,9,10];
// let arr2 = [...arr]; // Using spread operator to create a shallow copy of the array

// console.log(arr2);
// console.log(arr);

// arr2[5] = 100;

// console.log(arr2); //is this a shallow copy or deep copy?
// // deep copy is not possible for arrays in javascript
// // Arrays in JavaScript are reference types, so when you copy an array using the spread operator    

// console.log(arr);


// let arr =  { x:10, y: 100,
//         z: {
//         a:1,
//        }
//  };

// let arr1 = {...arr};

// arr1.x = 20;
// arr1.z.a = 2;
// console.log(arr);   
// console.log(arr1); // this is shallow copy not a deep copy

// // nested objects in JavaScript are not deep copied by default.
// // The spread operator creates a shallow copy, meaning 
// // that it copies the top-level properties  


// let obj = {
//         name: `Solo`,
//         city: `salem`,
//         age: 25,
//         address: {
//             doorNo: `3/200`,
//         }
//     }

//     // let temp = JSON.stringify(obj); // Convert the object to a JSON string

//     // console.log(temp);
//     // // This will log the JSON string representation of the object
//     // // {"name":"Solo","city":"salem","age":25}
//     // let obj1 = JSON.parse(temp);
//     // console.log(`this is before updating`, obj1);

//     // obj1.name = `Santo`;
//     // console.log(`this is after updating`, obj1);
//     // // this deep copy works because JSON.stringify and 
//     // // JSON.parse create a new object with its own memory space.


//     let obj1 = JSON.parse(JSON.stringify(obj));
//     console.log(`obj1`,obj1);
//     console.log(`obj`, obj);

//     obj1.name = `Santo`;
//     obj1.address.doorNo = `3/201`;

//     console.log(`obj1`, obj1);
//     console.log(`obj`, obj); // This will show that obj is not affected by changes to obj1


// Function Composition 
// const compose = (...functions) => {
//   return (input) => {
//     return functions.reduceRight((acc, fn) => {
//       return fn(acc);
//     }, input);
//   };
// };


// const add5 = (x) => x + 5;
// const multiplyBy3 = (x) => x * 3;
// const subtract10 = (x) => x - 10;

// const composedFunction = compose(subtract10, multiplyBy3, add5);
// const result = composedFunction(7);

// console.log(result);

// let compose = (...functions) =>{
//     return(...inputs) =>{
//         let ans =inputs;
//         for (let i = functions.length-1; i >= 0; i--){
//             ans = functions[i](...[].concat(ans));
//         }
//         return ans;
//     }
// }

// const add = (a,b) => a + b; // 
// const subtract = (a,b) => a - b;
// const multiply = (a,b) => a * b;

// let composedFn = compose(add, subtract, multiply);   
// const result = composedFn(5,2);

// console.log(result);



// Deep Clone Example

// const obj = [1,{x:100}, [2,4,6]];

// const deepClone = (obj) =>{
//     if(obj === null || typeof obj !== 'object') return obj;

// if(Array.isArray(obj)){
//     return obj.map(item => deepClone(item));
// }
// const copy = {};
// for(let key in obj){
//     copy[key] = deepClone(obj[key]);
// } 
// return copy;
// };


// const clone = deepClone(obj);
// console.log(obj);
// obj[1].x = 200; // Modifying the original object
// console.log(clone);









// let obj = {
//     test: function() {
//         console.log(this);
//     },
// }
// obj.test(); // This will log the global object (or undefined in strict mode)



//MAP

// const fruits = ['apple', 'orange','banana', 'kiwi'];

// const f = fruits.map((fr)=> fr.toUpperCase());

// console.log(fruits);
//  // This will log the original array, as map does not modify it
//  console.log(f)

// let arr = [1, 2];
// let a = arr.map((arr) => arr *2);

// console.log(arr); // This will log the original array, as map does not modify it
// console.log(a);

//  const loop =  (n) => {
//     let arr = [];
//     for(let i =1; i<=n; i++){
//         arr[i-1] = i * 2;
//     }
//       return arr;
// }
// console.log(loop(50));

// let arr = [1,2,3,4];

// const m = arr.map((a) =>{
//   return  a *50;
//     }
// );


// console.log(m); // This will log the modified array
// m.pop()
// console.log(m.reverse())

delete Array.prototype.map; // Remove the built-in map method to avoid conflicts
Array.prototype.map = function(callback) {
    let result = [];
    for (let i = 0; i < this.length; i++) {
        if (i in this) { // Check if the index exists in the array
            result[i] = callback(this[i], i, this);
        }
    }
    return result;
}
const arr = [1, 2, 3, 4];
console.log(arr.map((x, index) => {
    return index + x*2;
}
)); // This will log [2, 4, 6, 8]
   