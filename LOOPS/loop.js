/*
var x = 0;
while(x < 10){
    console.log("current value: " + x + "<br />");
    x++;
}
console.log("Loop has stopped!");*/

                  //FOR LOOP
/*var x = 0;
for( x = 0; x < 5; x++){
    console.log("Current value: " + x + "<br>");
}
console.log("loop stopped!"); */

                  //FOR IN LOOP in Objects
const person = {
    name: "Kigen",
    age: 20,
    job: "Software Engineer"
};
for(let x in person){  // x is the property name(as a string)
    console.log(x + ": " + person[x]);
}
