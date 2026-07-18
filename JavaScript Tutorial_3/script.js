// const student = {
//     fullName: "Maryam Akbar",
//     marks: 94.4,
//     printMarks: function () {
//         console.log("marks = ",this.marks);
//     },
// };

// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%");
//     },
//     calctax2 : function () {
//         console.log("tax rate is 20%");
//     }
// };

// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%");
//     },
// };

// const maryam = {
//     salary: 50000,
// };

// const akbar = {
//     salary: 50000,
// };

// const zahra = {
//     salary: 50000,
// };

// maryam.__proto__=employee;
// akbar.__proto__=employee;
// zahra.__proto__=employee;

// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%");
//     },
// };

// const maryam = {
//     salary: 50000,
//     calcTax(){
//         console.log("tax rate is 20%"); 
//     },
// };

// maryam.__proto__=employee;

// class ToyotaCar {
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
//     setBrand(brand){
//         this.brandName = brand;
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("fortunerCar");
// let lexus = new ToyotaCar();
// lexus.setBrand("lexusCar");

// class ToyotaCar {
//     constructor(brand, mileage){
//         console.log("creating new object");
//         this.brand = brand;
//         this.mileage = mileage
//     }
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
// }

// let fortuner = new ToyotaCar("fortuner", 10);
// console.log(fortuner);
// let lexus = new ToyotaCar("lexus", 12);
// console.log(lexus);

// class Parent {
//     hello(){
//         console.log("hello");
//     }
// }

// class Child extends Parent {}

// let Obj = new Child();

// class Person {
//     constructor(name) {
//         this.species = "home sapiens";
//         this.name = name;
//     }
//     eat(){
//         console.log("eat");
//     }
// }

// class Engineer extends Person {
//     constructor(name){
//         super(name);
//     }
//     work(){
//         super.eat();
//         console.log("solve problems, build something");
//     }
// }

// let engObj = new Engineer("maryam");

// let Data = "secret information";
// class User {
//     constructor(name,email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData(){
//         console.log("Data is =", Data);
//     }
// }

// class Admin extends User{
//     constructor(name,email){
//         super(name, email);
//     }
//     editData(){
//         Data = "some new value";
//     }
// }

// let student1 = new User("Zahra","zahra@gmail.com");

// let teacher1 = new User("saba","saba@gmail.com");

// let admin1 = new Admin("admin","admin@gmail.com");

// Error Handling
// let a = 50;
// let b = 10;
// console.log("a=",a);
// console.log("b=",b);
// console.log("a+b= ",a+b);
// try{
//     console.log("a+b= ",a+c);
// }catch(err){
//     console.log(err);
// }
// console.log("a-b= ",a-b);
// console.log("a*b= ",a*b);


// console.log("One");
// console.log("Two");
// console.log("Three");

// console.log("one");
// console.log("two");

// function hello(){
//     console.log("hello");
// }
// setTimeout(hello, 4000);

// console.log("three");
// console.log("four");

// console.log("one");
// console.log("two");

// setTimeout(() => {
//     console.log("hello");
// }, 4000);

// console.log("three");
// console.log("four");

// callback
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a, b, sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,sum);

// function calculator(a, b, sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,(a,b)=>{
//     console.log(a+b);
// });

// const hello = () => {
//     console.log("hello");
// }
// setTimeout(hello, 3000);

// let age = 19;
// if(age>=18){
//     if(age>=18){
//         if(age>=60){
//             console.log("senior");
//         }
//         else{
//             console.log("middle");
//         }
//     }else{
//         console.log("child");
//     }
// }

// for(let i=0; i<5; i++){
//     let str="";
//         for(let j=0; j<5; j++)
//         {
//             str=str+j;
//         }
//         console.log(i,str);
// }

// callback hell
// function getData(dataId){      //return data
//     console.log("data", dataId);
// }

// function getData(dataId){      //return data
//     setTimeout(() => {
//         console.log("data", dataId);
//     },2000);       //2s
// }

// callback hell
// function getData(dataId, getNextData){      //return data
//     setTimeout(() => {
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }

// console.log("gettig data1 ...");
// getData(1,()=>{
//     console.log("gettig data2 ...");
//     getData(2,()=>{
//         console.log("gettig data3 ...");
//         getData(3, ()=>{
//             console.log("gettig data4 ...");
//             getData(4);
//         });
//     });
// });

// Promises
// let promise = new Promise((resolve,reject) => {
//     console.log("I am a promise");
//     resolve("successfully");
// });

// let promise = new Promise((resolve,reject) => {
//     console.log("I am a promise");
//     reject("some error occurred");
// });

// function getData(dataId){      //return data
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data", dataId);
//             resolve("success");
//         },5000);
//     });
// }

// function getData(dataId){      //return data
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data", dataId);
//             resolve("success");
//         },5000);
//     });
// }

// const getPromise = () => {
//     return new Promise((resolve,reject) => {
//     console.log("I am a promise");
//     // resolve("success");
//     reject("network error");
// });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// promise.catch((error) => {
//     console.log("rejected", error);
// });

// function asyncFunc(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("successfully");
//         },4000);
//     });
// }

// console.log("fetching data1...");
// let p1 = asyncFunc();
// p1.then((res) => {
//     console.log(res)
// });

// function asyncFunction1(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("successfully");
//         },4000);
//     });
// }
// function asyncFunction2(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("successfully");
//         },4000);
//     });
// }

// console.log("fetching data1...");
// let p1 = asyncFunction1();
// p1.then((res) => {
//     console.log(res)
// });
// console.log("fetching data2...");
// let p2 = asyncFunction2();
// p2.then((res) => {
//     console.log(res)
// });

// Promise Chain
// one then insert other then
// function asyncFunction1(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("successfully");
//         },4000);
//     });
// }
// function asyncFunction2(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("successfully");
//         },4000);
//     });
// }

// console.log("fetching data1...");
// let p1 = asyncFunction1();
// p1.then((res) => {
//     console.log(res);
//     console.log("fetching data2...");
//     let p2 = asyncFunction2();
//     p2.then((res) => {
//         console.log(res);
//     });
// });

// function asyncFunction1(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("successfully");
//         },4000);
//     });
// }
// function asyncFunction2(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("successfully");
//         },4000);
//     });
// }

// console.log("fetching data1...");
// asyncFunction1().then((res) => {
//     console.log("fetching data2...");
//     asyncFunction2().then((res) => {});
// });

// Promise Chain
// function getData(dataId){      //return data
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("data", dataId);
//         resolve("success");
//         },3000);
//     });
// }

// console.log("getting data1 ...");
// getData(1).then((res) => {
//     console.log(res);
//     console.log("getting data2 ...");
//     getData(2).then((res) => {
//         console.log(res);
//         console.log("getting data3 ...");
//         getData(3).then((res) => {
//             console.log(res);
//             console.log("getting data4 ...");
//             getData(4).then((res) => {
//                 console.log(res);
//             });
//         });
//     });
// });

            // or
// getData(1).then((res) => {
//     return getData(2);
// }).then((res) => {
//     return getData(3);
// }).then((res) => {
//     return getData(4);
// }).then((res) => {
//     return getData(5);
// });

        // or
// console.log("getting data1 ... ");
// getData(1).then((res) => {
//     console.log("getting data2 ... ");
//     return getData(2);
// }).then((res) => {
//     console.log("getting data3 ... ");
//     return getData(3);
// }).then((res) => {
//     console.log("getting data4 ... ");
//     return getData(4);
// }).then((res) => {
//     console.log(res);
// });

// async-await
// async function hello(){
//    console.log("hello");
// }

                // or
// function api(){
//         return new Promise((resolve,reject) => {
//                 setTimeout(() => {
//                         console.log("weather data");
//                         resolve(200);
//                 },4000);
//         });
// }

// async function getWeather(){
//         await api();
// }

                // Multi call async-await
// function api(){
//         return new Promise((resolve,reject) => {
//                 setTimeout(() => {
//                         console.log("weather data");
//                         resolve(200);
//                 },4000);
//         });
// }

// async function getWeatherData(){
//         await api();
//         await api();
// }

// Async-await         with unnecessary call
// function getData(dataId){      //return data
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("data", dataId);
//         resolve("success");
//         },2000);
//     });
// }

// async function getdataAll(){
//     console.log("getting data1 ...");
//     await getData(1);
//     console.log("getting data2 ...");
//     await getData(2);
//     console.log("getting data3 ...");
//     await getData(3);
//     console.log("getting data4 ...");
//     await getData(4);
//     console.log("getting data5 ...");
//     await getData(5);
//     console.log("getting data6 ...");
//     await getData(6);
// }

// Async-await                not call need auto call
// function getData(dataId){      //return data
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("data", dataId);
//         resolve("success");
//         },2000);
//     });
// }

// (async function getdataAll(){
//     console.log("getting data1 ...");
//     await getData(1);
//     console.log("getting data2 ...");
//     await getData(2);
//     console.log("getting data3 ...");
//     await getData(3);
//     console.log("getting data4 ...");
//     await getData(4);
//     console.log("getting data5 ...");
//     await getData(5);
//     console.log("getting data6 ...");
//     await getData(6);
// })();

// API Calls
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";

// let promise = fetch(URL);
// console.log(promise);

// API Call (async await)
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";

// const getCats = async () => {
//     console.log("getting data ...");
//     let response = await fetch(URL);
//     console.log(response);
// };


        // or
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";

// const getCats = async () => {
//     console.log("getting data ...");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     console.log(data);
// };

        // or
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";

// const getCats = async () => {
//     console.log("getting data ...");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     console.log(data[0]);
//     console.log(data[0].id);
// };

        // or  with HTNL page Print 
                // async await
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";
// const factPara = document.querySelector("#fact");
// const btn = document.querySelector("#btn");

// const getCats = async () => {
//     console.log("getting data ...");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     console.log(data[0]);
//     factPara.innerText = data[1].id;
// };

// btn.addEventListener("click", getCats);

                // promise chain
// const URL = "https://api.thecatapi.com/v1/images/search?limit=10";
// const factPara = document.querySelector("#fact");
// const btn = document.querySelector("#btn");

// function getCats(){
//         fetch(URL)
//         .then((response) => {
//                 return response.json();
//         })
//         .then((data) => {
//                 console.log(data);
//                 factPara.innerText = data[1].id;
//         });
// }

// btn.addEventListener("click", getCats);

// post request
// let options = {
//         method: "POST",
//         headers: {
//                 "Content-type": "application/json"
//         },
//         body: JSON.stringify({
//                 title: 'maryam',
//                 body: 'ma',
//                 userId: 1100,
//         }),
// }

// fetch('https://jsonplaceholder.typicode.com/posts', options)
//   .then((response) => response.json())
//   .then((json) => console.log(json));

// post request with async await => return promise
// const createTodo = async() => {
//         let options = {
//                 method: "POST",
//                 headers: {
//                         "Content-type": "application/json"
//                 },
//                 body: JSON.stringify({
//                         title: 'maryam',
//                         body: 'multan',
//                         userId: 1100,
//                 }),
//         }
// let p = await fetch('https://jsonplaceholder.typicode.com/posts', options);
//         let response = await p.json();
//         return response;
// }


// const mainFunc = async () => {
//         let todo = await createTodo();           
//         console.log(todo);
// }

// mainFunc();

//post request with async await => todo object pass
// const createTodo = async(todo) => {
//         let options = {
//                 method: "POST",
//                 headers: {
//                         "Content-type": "application/json"
//                 },
//                 body: JSON.stringify(todo),
//         }
// let p = await fetch('https://jsonplaceholder.typicode.com/posts', options);
//         let response = await p.json();
//         return response;
// }


// const mainFunc = async () => {
//         let todo = {
//                         title: 'maryam',
//                         body: 'sahiwal',
//                         userId: 1100,
//                 }
//         let todor = await createTodo(todo);
//         console.log(todor);
// }

// mainFunc();

//post request with async await => todo object pass post and get
const createTodo = async(todo) => {
        let options = {
                method: "POST",
                headers: {
                        "Content-type": "application/json"
                },
                body: JSON.stringify(todo),
        };
let p = await fetch('https://jsonplaceholder.typicode.com/posts', options);
        let response = await p.json();
        return response;
};

const getTodo = async (id) => {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);
        let r = await response.json();
        return r;
};


const mainFunc = async () => {
        let todo = {
                        title: 'maryam',
                        body: 'sahiwal',
                        userId: 1100,
                };
        let todor = await createTodo(todo);
        console.log(todor);
        console.log(await getTodo(5));
};


mainFunc();