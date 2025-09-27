// primitive
let a = 10;
let b = a; //copy the value of a into b
b = 20; //change b
console.log(a); //10
console.log(b); //20
 

//object
let obj1 = { value: 10};
let obj2 = obj1; //copy the reference of obj1 into obj2
obj2.value = 20; //change obj2
console.log(obj1.value); //20
console.log(obj2.value); //20
