// Coding

// 1

// let x = "123";
// x = Number(x) + 7 ;
// console.log(x);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2 

// let v = 0;
// if(!Boolean(v))
//     console.log("Invalid")
// else
//     console.log("Valid");
    
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 3

// for(let i = 1; i<= 10 ; i++){

//     if(i%2 == 0)
//         continue;
//     console.log(i);

// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 4

// let x = [1,2,3,4,5]
// let y = x.filter((ele, index, arr)=>{
//     return ele%2==0;
// });
// console.log(y);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 5

// let x = [1,2,3] , y = [4,5,6];
// let z = [...x, ...y]
// console.log(z);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 6 

// let x = 2;

// switch (x) {
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;

//     default:
//         console.log("Invalid Week Number");
//         break;
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 7

// let x = ["a", "ab", "abc"];
// let y = x.map((ele, index , arr)=>{
//     return ele.length;
// });
// console.log(y);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//8

// function divisible(x){
// if(x%3 == 0 && x%5 == 0)
//     console.log("Divisible By Both");
// else
//     console.log("Not Divisible");}

// let x = 15 ;
// divisible(x);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 9 

// let pow = (x) => {return x*x;}
// let x = 5;
// console.log(pow(x));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 10

// function info(person){
//     const {name, age} = person;
//     return `${name} is ${age} years old`;
// }

// const person = {name: 'John', age: 25}
// console.log(info(person));


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 11

// function sum(...numbers){
//     let result = 0;
//     for(let i = 0; i< numbers.length; i++){
//          result += numbers[i]; 
//     }
//     return result;
// }

// let x = 1 , y = 2 , z = 3 , w = 4 ; v = 5 ;
// console.log(sum(x,y,z,w,v));

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 12

// function wait(){
//     return new Promise ((resolve, reject) => {

//         setTimeout(() => {
//         resolve("Success");
        
//     }, 3000);
//     })
// }

// wait().then(
//     (result) => {
//         console.log(result);
        
//     }
// )

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 13

// function largestNum(arr){
//     let max = 0;
//     for(let i = 0; i<arr.length; i++){

//         if (arr[i] > max)
//             max = arr[i] ;
//     }

//     return max ;

// }

// let x = [1, 3, 7, 2, 4];
// console.log(largestNum(x));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 14 

// function keys(obj){
// return Object.keys(obj);
// }

// obj = {name: "John", age: 30}
// console.log(keys(obj));

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 15

// function splits(str){
// return str.split(" ")
// }

// let str = "The quick brown fox" ;
// console.log(splits(str));

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Essay 

// 1

// ForEach : Run all async in nearly the same time , No time to break the loop
// ForOf : Can run async or sync , Can break the loop 

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2

// Hoisting : Moving the declaration of the variable to the top of the code
// Ex:
// console.log(x);
// var x;
// Undefined is printed bec the declaration of the x is moved into the top of the code

// TDZ : The zone that the variable can be read but cannot be accessed 
// Ex:
// console.log(x);
// let x;
// Error occured as the variable cannot be accessed 

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 3

//  == : checks the right side is true or false accroding to the left side only
//  === : checks the right side is true or false accroding to the left side and the datatype of the right side is the same
// or different than the left side

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 4

// Put the code in the try braces to check weather its okay to runs or not if its okay it will runs else then will enter the 
// catch and runs the code between its braces 
// It is important in the async as if the the code didn't run and enters the catch it will display an error message and continue
// the other async without stoping the code and not run the rest of it waiting for the execution of the wrong code that wont be executed

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 5

// Conversion : You change the type of the data by yourself by calling bulit in methods in object of javascrpit as Number()
// Ex:
// let str = "123";
// console.log(str); // string 
// console.log(Number(str)); // string converted into number

// Coercion : The datatype is changed automaticlly by the javascript itself
// Ex:
// let str = "3";
// console.log(str + 2); // "32" 2 is coerced into a string and concated to "3"
// console.log(str - 2); // 1 "3" is coerced into a number and subracted from 2 

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////







    
  
