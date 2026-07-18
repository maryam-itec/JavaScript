//Chapter #1

// fullName="Maryam";
// console.log("fullName");
// console.log(fullName);

// age=24;
// console.log(age);

// price=99.9;
// console.log(price);

// x = null;
// console.log(x);

// y = undefined;
// console.log(y);

// isFollow = false;
// console.log(isFollow);

// isFollow = true;
// console.log(isFollow);

// fullName = 25;
// console.log(fullName);

// fullName = "Maryam";
// console.log(fullName);

// FULLNAME = "Akbar";
// console.log(FULLNAME);

// fullName$ = "Ali";
// console.log(fullName$);

// fullName_ = "Sara";
// console.log(fullName_);

// fullName123 = "Reza";
// console.log(fullName123);

//NOt allowed variable names
// full Name = "Rana";
// console.log(full Name);

//NOt allowed variable names
// fullName@ = "Reza";
// console.log(fullName@);

// _fullName = "Sara";
// console.log(_fullName);

// $fullName = "Reza";
// console.log($fullName);

// fullName = "Reza";
// console.log(fullName);

// FullName = "Reza";
// console.log(FullName);

//Not allowed variable names
// 1fullName = "Reza";
// console.log(1fullName);

// Not allowed variable names show browser error it reserved keyword
// console = "Hello";
// console.log(console);

// Console = "Hello";
// console.log(Console);

// fullName = "Reza";
// console.log(fullName);

// isFlow = true;
// console.log(isFlow);

// let variable declaration and initialization
// let fullName = "Maryam";
// let age = 24;
// let price = 99.9;
// console.log(fullName);
// console.log(age);
// console.log(price);

// let variable not re-declared
// let age = "Maryam";
// let age = 24;
// let age = 99.9;
// console.log(age);

// let variable can be re-assigned
// let age = "Maryam";
// age = 24;
// age = 99.9;
// console.log(age);

// var variable declaration and initialization
// var fullName = "Maryam";
// var age = 24;
// var price = 99.9;
// console.log(fullName);
// console.log(age);
// console.log(price);

// var variable can be re-declared
// var age = "Maryam";
// var age = 24;
// var age = 199.9;
// console.log(age);

// var variable can be updated
// var age = "Maryam";
// age = 24;
// age = 99.9;
// console.log(age);

// const variable declaration and initialization
// const fullName = "Maryam";
// console.log(fullName);

// const variable cannot be re-declared
// const age = 24;
// const age = 25; // This will cause an error because 'const' variables cannot be re-declared
// console.log(age);

// const variable cannot be updated
// const price = 24;
// price = 25; // This will cause an error because 'const' variables cannot be updated
// console.log(price);

//This case use of const variable
// const PI = 3.14;
// console.log(PI);

// Example of undefined variable for let variable
// let a;
// console.log(a);

// let a = 10;
// console.log(a);

// Example of undefined variable for const variable
// const a;
// console.log(a);

// const a = 10;
// console.log(a);

// Example of block scope with let
// {
//     let a= 20;
//     console.log(a);
// }

// Block in let variable is not re-declared
// {
//     let a = 20;
//     let a = 30;
//     console.log(a);
// }

// Block in let variable is re-declared only create new block
// {
//     let a = 20;
//     console.log(a);
// }
// {
//     let a = 30;
//     console.log(a);
// }


//primitive Data Type
    //Number
    // let age = 24;

    // let price = 100.5;

    // //String
    // let fullName = "Maryam";

    // //Boolean
    // let isFollow = true;

    // //Undefined
    // let x;

    // //Null
    // let y = null;

    // //BigInt
    // let z = BigInt("123");

    // //Symbol
    // let s = Symbol("unique");

    // let n = Symbol("Hello!");

//Non-primitive Data Type
    //Object

    // const student = {
    //     fullName : "Maryam Akbar",
    //     age : 24,
    //     cgpa : 3.8,
    //     isPassed : true,
    // }

    // console.log(student);   
    // console.log(student.fullName);
    // console.log(student.age);       
    // console.log(student.cgpa);
    // console.log(student.isPassed);

    // console.log(student["fullName"]);
    // console.log(student["age"]);
    // console.log(student["cgpa"]);
    // console.log(student["isPassed"]);

    //increase age
    // student.age = student.age + 1;
    // console.log(student.age);

    // student["age"] = student["age"] + 1;
    // console.log(student["age"]);

    // //update fullName
    // student.fullName = "Sara Akbar";
    // console.log(student.fullName);

    // student["fullName"] = "zahra Akbar";
    // console.log(student["fullName"]);



// Practice qestion 1
    // const product = {
    //     title : "Ball Pen",
    //     rating : 5,
    //     isDeal : true,
    //     price : 270,
    //     offer : 5
    // };
    // console.log(product);

    // console.log(product.title);
    // console.log(product.rating);    
    // console.log(product.isDeal);
    // console.log(product.price); 
    // console.log(product.offer);

// Practice qestion 2
    const profile ={
        userName : "@Akbar",
        isFollow : true,
        followers : 1000,
        following : 500
    };

    console.log(profile);
    console.log(typeof profile);

    console.log(profile.userName);
    console.log(typeof profile.userName);

    console.log(profile.isFollow);
    console.log(typeof profile.isFollow);

    console.log(profile.followers);
    console.log(typeof profile.followers);

    console.log(profile.following);
    console.log(typeof profile.following);

