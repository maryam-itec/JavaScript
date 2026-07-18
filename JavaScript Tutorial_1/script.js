//JavaScript
//Chapter #2
            //Operator
    // Arthemetic Operator in JavaScript

        // Using the `+` operator for addition
        // let a = 5;
        // let b = 2;
        // console.log("a + b = " , a + b);

        //or
        // let a = 5;
        // let b = 2;
        // let c = a + b;
        // console.log("a + b = ", c);

        // Using the `-` operator for subtraction
        //  let a = 8;
        //  let b = 6;
        //  console.log("a - b = ", a - b);

        // Using the `*` operator for subtraction
        // let a = 5;
        // let b = 2;
        // console.log("a * b = ", a * b);

        // Using the `/` operator for subtraction
        // let a = 5;
        // let b = 2;
        // console.log("a / b = ", a / b);

        // Using the `%` operator for subtraction
        // let a = 5;
        // let b = 2;
        // console.log("a % b = ", a % b);

        // Using the `**` operator for subtraction
        // a^b
        // let a = 5;
        // let b = 2;
        // console.log("a ** b = ", a ** b);

    // Unary Operator in JavaScript

        //Increment Operator `++`
        // let a = 5;
        // console.log("a =",a); 
        // a = a + 1;
        // console.log("a =",a);
        //or
        // let a = 5;
        // console.log("a =",a); 
        // a++;
        // console.log("a =",a);

        //Decrement Operator
        // let a=5;
        // a=a-1;
        // console.log("a =",a);
        //or
        // let a=5;
        // a--;
        // console.log("a =",a);

        //Post Increment `a++`
        // let a = 5;
        // console.log("a++ =",a++);
        // console.log("a =",a);

        //Pre Increment `++a`
        // let a = 5;
        // console.log("++a =",++a);
        // console.log("a =",a);

        //Post decrement `a--`
        // let a = 5;
        // console.log("a-- =",a--);
        // console.log("a =",a);

        //Pre decrement `--a`
        // let a = 5;
        // console.log("--a =",--a);
        // console.log("a =",a);

    // Assignment Operator in JavaScript
        
        // Operator `=`
        // let a = 8;
        // console.log("a =",a);

        //or
        // let a = 20;
        // let b = 70;
        // a = b;
        // console.log( a );

        //Operator `+=`
        // let a=5;
        // a += 4;            //a=a+4
        // console.log("a =",a);

        //Operator `-=`
        // let a=5;
        // a -= 4;            //a=a-4
        // console.log("a =",a);

        // //Operator `*=`
        // let a=5;
        // a *= 4;            //a=a*4
        // console.log("a =",a);

        //Operator `/=`
        // let a=5;
        // a /= 4;            //a=a/4
        // console.log("a =",a);

        //Operator `%=`
        // let a=5;
        // a %= 4;            //a=a%4
        // console.log("a =",a);

        //Operator `**=`
        // let a=5;
        // a **= 4;            //a=a**4
        // console.log("a =",a);

    // Comparison Operator in JavaScript
        //Operator `==`
        // let a = 5;
        // let b = 2;
        // console.log("a == b ",a == b);
        // b = 5;
        // console.log("a == b ",a == b);

        //Operator `!=`
        // let a = 5;
        // let b = 5;
        // console.log("a != b " , a != b );
        // b = 2;
        // console.log("a != b " , a != b );


        //Operator `==`
        // let a = 5;
        // let b = "5";  // string convert number than compare
        // console.log("a == b", a == b );

        //Operator `===` Strict version 
        // let a = 5;
        // let b = "5";  // string not convert number only compare 
        // console.log("a === b", a === b );

        //Operator `!=`
        // let a = 5;
        // let b = "5";  // string convert number than compare
        // console.log("a != b " , a != b );
        // b = 2;
        // console.log("a != b " , a != b );

        //Operator `!==` Strict version 
        // let a = 5;
        // let b = "5";  // string not convert number only compare
        // console.log("a != b " , a !== b );
        // b = 2;
        // console.log("a != b " , a !== b );

        //Operator `>`
        // let a = 5;
        // let b = 3;
        // console.log("5 > 3" , a > b);
    
        //Operator `<`
        // let a = 5;
        // let b = 3;
        // console.log("5 < 3" , a < b);

        //Operator `>`
        // let a = 2;
        // let b = 2;
        // console.log("2 >= 2" , a >= b);

        //Operator `<`
        // let a = 2;
        // let b = 2;
        // console.log("2 <= 2" , a <= b);
        // a = 1;
        // console.log("1 <= 2" , a <= b);
        // a = 3;
        // console.log("3 <= 2" , a <= b);

    //Logical Operator
        //AND `&&` Operator
        // let a = 6;
        // let b = 5;
        // let cond1 = a > b;
        // let cond2 = a == 6;
        // console.log("Cond1 && Cond2 =", cond1 && cond2); 

        //or
        // let a = 6;
        // let b = 8;
        // let cond1 = a > b;
        // let cond2 = a == 6;
        // console.log("Cond1 && Cond2 =", cond1 && cond2); 
        // b = 5;
        // cond1 = a > b;
        // console.log("Cond1 && Cond2 =", cond1 && cond2);
    
        //AND `||` Operator
        // let a = 5;
        // let b = 5;
        // let cond1 = a > b;
        // let cond2 = a == 6;
        // console.log("Cond1 || Cond2 =", cond1 || cond2);

        //or
        // let a = 8;
        // let b = 5;
        // let cond1 = a > b;
        // let cond2 = a == 6;
        // console.log("Cond1 || Cond2 =", cond1 || cond2);

            // Conditional Statement
    //if statement
        // let mode;
        // let color;
        // if(mode === "dark-mode")
        // {
        //     color = black;
        // }
     
        //or
        // let mode = "dark";   //or
        // let mode = "light";

        // let color;
        
        // if(mode === "dark")
        // {
        //     color = "black";
        // }
        // if(mode === "light")
        // {
        //     color = "white";
        // }
        // console.log(color);

        // let mode = "dark";   //or
        // let mode = "light";  // or
        // let mode = "green";

        // let color;
        
        // if(mode === "dark")
        // {
        //     color = "black";
        // }
        // else
        // {
        //     color = "white";
        // }
        // console.log(color);


    //if statement
        // let age = 18;
        // let age = 16;
        // if(age >= 18)
        // {
        //     console.log("You can vote");
        // }
        // if(age < 18)
        // {
        //     console.log("You cannot vote");
        // }

    //if-else statement
        // let age = 18;
        // if(age >= 18)
        // {
        //     console.log("You can vote");
        // }
        // else
        // {
        //     console.log("You cannot vote");
        // }

        //Even and Odd number
        // let num = 52;
        // if(num%2 === 0)
        // {
        //     console.log(num,"It is Even number")
        // }
        // else{
        //     console.log(num,"It is Odd number")
        // }

    //if-else-if statement
        // let age = 77;
        // if(age < 18)
        // {
        //     console.log("Junior");
        // }
        // else if(age > 60)
        // {
        //     console.log("senior");
        // }
        // else
        // {
        //     console.log("middle");
        // }

        // let mode = "dark";
        // let color;
        // if(mode === "dark")
        // {
        //     color = "black"; 
        // }
        // else if(mode === "light")
        // {
        //     color = "white";
        // }
        // else if(mode === "pink")
        // {
        //     color = "pink";
        // }
        // else
        // {
        //     color = "green";
        // }
        // console.log(color);


        // //without block one line execute
        //  if(mode === "dark") 
        //     color = "black";
        //  console.log(color);

    //Ternary Operators
        // let age = 25;
        // let result = age >= 18? "adult":"NotAdult";
        // console.log(result);

        //or
        // let age = 5;
        // age >= 18? console.log("adult"):console.log("NotAdult");

    //Switch Statement
        // let day = "Tuesday";
        // switch(day)
        // {
        //     case "Monday":
        //         console.log("It is start day of week");
        //         break;
        //     case "Tuesday":
        //         console.log("It is second day of week");
        //         break;
        //     case "Wednessday":
        //         console.log("It is 3rd day of week");
        //         break;
        //     case "Thrusday":
        //         console.log("It is 4th day of week");
        //         break;
        //     case "Friday":
        //         console.log("It is 5th day of week");
        //         break;
        //     case "Satureday":
        //         console.log("It is 6th day of week");
        //         break;
        //     default:
        //         console.log("It is last day of week");
        // }
        

    //Practice Question

        // alert("Hello!");
        // prompt("Hello!");

        //User input
        // let name = prompt("Enter Name: ");
        // console.log(name);

    //Question #1
        // let num = prompt("Enter a number: ");
        // if(num%5 === 0)
        // {
        //     console.log(num,"is multiple of 5");
        // }
        // else
        // {
        //     console.log(num,"is not multiple of 5");
        // }

    //Question #2
        // let score = 50;
        // let grade;
        // if(score >= 90 && score <= 100)
        // {
        //     grade = "A";
        // }
        // else if(score >= 70 && score <= 89)
        // {
        //     grade ="B";
        // }
        // else if(score >=60 && score <= 69)
        // {
        //     grade ="C";
        // }
        // else if(score >= 50 && score <= 59)
        // {
        //     grade ="D";
        // }
        // else if(score >= 0 && score <= 49)
        // {
        //    grade = "F"; 
        // }
        // console.log(grade,"Grade");

    //or   with prompt
        // let score = prompt("Enter you Number:");
        // let grade;
        // if(score >= 90 && score <= 100)
        // {
        //     grade = "A";
        //     console.log(grade,"Grade");
        // }
        // else if(score >= 70 && score <= 89)
        // {
        //     grade ="B";
        //     console.log(grade,"Grade");
        // }
        // else if(score >=60 && score <= 69)
        // {
        //     grade ="C";
        //     console.log(grade,"Grade");
        // }
        // else if(score >= 50 && score <= 59)
        // {
        //     grade ="D";
        //     console.log(grade,"Grade");
        // }
        // else if(score >= 0 && score <= 49)
        // {
        //    grade = "F";
        //    console.log(grade,"Grade"); 
        // }


//Chapter #3
                //Loop & String
    //Loop :- execute a piece of code again and again

    //for loop
        // for(let i=1; i<=5; i++)
        // {
        //     console.log("College");
        // }
        // console.log("Loop has ended");

    //calculate sum of 1 to 5
        // let sum=0;
        // for(let i=1; i<=5; i++)
        // {
        //     sum = sum + i;
        // }
        // console.log("sum =",sum);
     
    //calculate sum of 1 to n
        // let sum = 0;
        // let n = 5;
        // for(let i=1; i<=n; i++)
        // {
        //     sum = sum + i;
        // }
        // console.log("sum =",sum);


    //while loop
        // let i=1;
        // while(i<=5)
        // {
        //     console.log("i=",i);
        //     i++;
        // }

    //do-while loop  
        // let i=1;
        // do{
        //     console.log("College");
        //     i++;
        // }while(i<=5);

        //or
        // let i=20;     //condition execute without check at least one
        // do{
        //     console.log("College");
        //     i++;
        // }while(i<=5);       //use semicolon

    //for-of loop
        //find string value by individual
        // let str = "College";
        // for(let i of str)
        // {
        //     console.log(i);
        // }

        //find string size
        // let str = "JavaScript";
        // let size = 0;
        // for(let val of str)
        // {
        //     console.log(val);
        //     size++;
        // }
        // console.log("String size =",size);

    //for-in loop
        // let student = {
        //     fullName : "Maryam",
        //     age : 20,
        //     cgpa : 2.5,
        //     isPass : true
        // };
        // for(let key in student)
        // {
        //     // console.log(key,student[key]);
        //     console.log("Key =",key," value =",student[key]);
        // }

    //print number 0 to 100
        // for(let num=0; num<=100; num++)
        // {
        //     console.log("num =",num);
        // }

    //factorial
        // let n = 8;
        // let f = 1;
        // for(let i=1; i<=n; i++)
        // {
        //     f = f * i;
        // } 
        // console.log(f);
        // console.log("Factorial ",n,"is ",f);
    
    //Question #1
        //Even number
        // let num = 67;
        // for(let num=0; num<=100; num++)
        // {
        //     if(num%2 === 0)
        //     {
        //         console.log("Even number",num);
        //     }
        // }

        //Odd number
        // let num = 67;
        // for(let num=0; num<=100; num++)
        // {
        //     if(num%2 !== 0)
        //     {
        //         console.log("Odd number",num);
        //     }
        // }

        //Question #2
        // let gameNum = 5;
        // let userNum = prompt("Guess the game number");
        // while(userNum != gameNum) 
        // {
        //     userNum = prompt("You entered wrong number: Guess Again");
        // }
        // console.log("Congratulations, you entered the right number");

    //String
        // let str = "College";
        // let str2 = 'Maryam';

    //Template literals
        // let obj = {
        //     item : "Pen",
        //     price : 10
        // };
        // //    //simple
        // console.log("The cost of",obj.item,"is",obj.price,"rupees");
        // //with template literals
        // console.log(`The cost of ${obj.item} is ${obj.price} rupees`);

        //or
        // let specialStr = `This is a literal ${1+2+3}`;
        // console.log(specialStr);

        // let str = "Apna\tCollege";
        // let str = "Apna\nCollege";
        // let str = "Apna\'College";
        // let str = "Apna\"College";

        // let str = "Apna\\College";
        // let str = "ApnaCollege";
        // console.log(str);
        // console.log(str.length);

    //toUpperCase  -> no change orignal string
    //     let str = "ApnaCollege";
    //     str.toUpperCase();
    //     console.log(str);

        //update string value
        // let str = "ApnaCollege";
        // str = str.toUpperCase();
        // console.log(str);

        //or create new string and update value
        // let str = "ApnaCollege";
        // let newStr = str.toUpperCase();
        // console.log(str);
        // console.log(newStr);

    //toLowerCase  -> no change orignal string
        // let str = "ApnaCollege";
        // str = str.toLowerCase();
        // console.log(str);

    //trim
        // let str = "    Apna College JS     ";
        // str = str.trim();
        // console.log(str);

    //slice
        // let str = "ApnaCollege";
        // str = str.slice(3,6);
        // console.log(str);

        //or  
        // let str = "hello";
        // str = str.slice(0,3);
        // console.log(str);

        //or
        // let str = "0123456";
        // str = str.slice(1,3);
        // console.log(str);

        //ending index optional
        // let str = "hello";
        // str = str.slice(2);
        // console.log(str);

        //concatenation
            // let str1 = "apna";
            // let str2 = "college";
            // let res = str1.concat(str2);
            // console.log(res);
            //  let res1 = str2.concat(str1);
            // console.log(res1);

        //or 
            // let str1 = "apna";
            // let str2 = "college";
            // let res = str1 + str2;
            // console.log(res);

        //or
            // let str1 = "apna";
            // let str2 = "college";
            // let res = "I am learning coding from "+str1+str2;
            // console.log(res);

        //or
            // let str1 = "apna";
            // let str2 = "college";
            // let res = "Hello"+123;
            // console.log(res);

        //replace value
        // let str = "hello";
        // console.log(str.replace("h","y"));

        //or
        // let str = "hello";
        // console.log(str.replace("lo","p"));

        //or  only one value (lo) replace
        // let str = "hellololo";
        // console.log(str.replace("lo","p"));

        //or all value replace
        // let str = "hellololo";
        // console.log(str.replaceAll("lo","p"));

     //character search
        // let str = "ILoveJS";
        // console.log(str.charAt(3));

    //replace I TO S
        // let str = "ILoveJS";
        // str[0] = "s";
        // consol.log(str);  //error not applay

        // let str = "ILoveJS";
        // console.log(str.replace("I","P"));

    //Question #1
        // let fullName = prompt("Enter your fullName Without space");
        // let userName = "@"+ fullName + fullName.length;
        // console.log(userName);

        //or
        // let fullName = prompt("Enter your fullName Without space");
        // let userName = `@${fullName}${fullName.length}`;
        // console.log(userName);

        //or not not
        // let fullName = prompt("Enter your fullName Without space");
        // console.log("@",fullName,fullName.length);

        //    The end



//Chapter #4
                        //Array
    //create Array
    // let marks = [97,82,75,64,36];
    // console.log(marks);

    //Array length
    // let marks = [97,82,75,64,36];
    // console.log(marks);
    // console.log(marks.length);

    //String Array
    // let heroes = ["spiderman","batman","Thor"];
    // console.log(heroes);

    //Array indices
    // let marks = [97,82,75,64,36];
    // console.log(marks);
    // console.log(marks[2]);
    // console.log(marks[0]);
    // console.log(marks[8]);

    //change Array value 64 change 66
    // let marks = [97,82,64,76,36];
    // console.log(marks);
    // marks[2]=66;
    // console.log(marks);

    //for loop
    // let heroes = ["Man","SpiderMan","Salesman"];
    // for(let i=0; i<heroes.length; i++)
    // {
    //     console.log(heroes[i]);
    // }

    //for loop
    // let heroes = ["MA","SA","DA","MT","SS"];
    // for(let i=0; i<heroes.length; i++)
    // {
    //     console.log(heroes[i]);
    // }

    //for-of loop
    // let heroes = ["MA","SA","DA","MT","SS"];
    // for(let element of heroes)
    // {
    //     console.log(element);
    // }
    
    //for-of loop   find individual city in multiple cities
    // let cities = ["Multan","Sahiwal","Lahore"];
    // for(let city of cities)
    // {
    //     console.log(city);
    //     //console.log(city.toUpperCase());
    //     // console.log(city.toLowerCase());
    // }

              //Practice Question
    //Question #1
            //for loop
    // let marks = [85,97,44,37,76,60];
    // let sum = 0;
    // let average;
    // for(let i=0; i<marks.length; i++)
    // {
    //     sum = sum + marks[i];
    // }
    // average = sum / marks.length;
    // console.log(average);

    //or
    // let marks = [85,97,44,37,76,60];
    // let sum = 0;
    // for(let i=0; i<marks.length; i++)
    // {
    //     sum += marks[i];
    // }
    // let avg = sum / marks.length;
    // console.log(avg);


            //for-of loop
    // let marks = [85,97,44,37,76,60];
    // let sum = 0;
    // for(let val of marks)
    // {
    //     sum += val;
    // }
    // let avg = sum / marks.length;
    // //console.log(avg);
    // console.log(`avg marks of the class = ${avg}`);
    

    //Question #2
    //  let items = [250,645,300,900,50];
    //  for(let i=0; i<items.length; i++)
    //  {
    //     let offer = items[i]/10;
    //     items[i] -= offer;
    //     // items[i] = items[i] - offer;
    //     // console.log(items[i]);
    //  }
    //  console.log(items);
     
    //or
    //indirect way
    // let items =[250,645,300,900,50];
    // let i=0;
    // for(let val of items)
    // {
    //     let offer = val/10;
    //     items[i] = items[i] - offer;
    //     console.log(`value after offer = ${items[i]}`);
    //     i++;
    // }


            //Array Methods
    //push()     change orignal array
       //let foodItems = ["potato","apple","Litchi","tomato"];
       //console.log(foodItems);
       //foodItems.push("burger");
       //console.log(foodItems);

    //multy push()
        // let foodItems = ["potato","apple","Litchi","tomato"];
        // console.log(foodItems);
        // foodItems.push("chips","burger","paneer");
        // console.log(foodItems);

    //pop()         //change orignal array
        // let foodItems = ["potato","apple","Litchi","tomato"];
        // console.log(foodItems);
        // foodItems.pop();
        // console.log(foodItems);

        //or  delete and return delete value 
        // let foodItems = ["potato","apple","Litchi","tomato"];
        // console.log(foodItems);
        // let deletedItem=foodItems.pop();
        // console.log("Deleted Items is",deletedItem);
        // console.log( foodItems ) ;

    //toString()  not orignal array change
        // let foodItems = ["potato","apple","litch"];
        // console.log(foodItems);
        // console.log(foodItems.toString());  //print with change 
        // console.log(foodItems);

    //or
        // let marks = [97,86,54,36];

    //concat()      //no change orignal array
        // let mHeroes = ["SpiderMan","ironMan","thor"];
        // let dcHeroes = ["SuperMan","batman"];

        // let heroes = mHeroes.concat(dcHeroes);
        // console.log(heroes);

        //or
        // let mHeroes = ["SpiderMan","ironMan","thor"];
        // let dcHeroes = ["SuperMan","batman"];

        // let heroes = dcHeroes.concat(mHeroes);
        // console.log(heroes);

    //Multi concat()
        // let mHeroes = ["SpiderMan","ironMan","thor"];
        // let dcHeroes = ["SuperMan","batman"];
        // let pakHeroes = ["ImranKhan","batmans"];

        // let heroes = mHeroes.concat(dcHeroes,pakHeroes);
        // console.log(heroes);

    //unshift()         change orignal array
        // let marvelHeroes = ["thor","spiderman","ironman"];
        // console.log(marvelHeroes);
        // marvelHeroes.unshift("antman");
        // console.log(marvelHeroes);

    //shift()              change orignal array
        // let marvelHeroes = ["thor","spiderman","ironman"];
        // console.log(marvelHeroes);
        // marvelHeroes.shift();
        // console.log(marvelHeroes);

    //slice()           no change orignal array
        // let marvelHeroes = ["thor","spiderman","ironman","Dr"];
        // console.log(marvelHeroes);
        // console.log(marvelHeroes.slice(1,3));
        //console.log(marvelHeroes);

        //console.log(marvelHeroes.slice(1));

        //copy array
        // console.log(marvelHeroes.slice());

    //splice()      change orignal string
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(2,1,101);
        // console.log(arr);

        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(2,2,101,102);
        // console.log(arr);

    //Add element
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(2,0,101);
        // console.log(arr);

    //Delet element
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(3,1);
        // console.log(arr);
    
    //Replace element   4 replace 104
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(3,1,104);
        // console.log(arr);

    //pass one index than index and after element delet
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice(4);
        // console.log(arr);

    //No pass index    print copy array
        // let arr = [1,2,3,4,5,6,7];
        // arr.splice();
        // console.log(arr);

    //Practice Question   change orignal array
        // let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
        // // a)
        //     // companies.shift();
        //     // console.log(companies);
        
        //  //or
        //     // let retVal = companies.shift();
        //     // console.log("Deleted value is",retVal);
        //     // console.log(companies);
        
        // // b)
        //     // companies.splice(2,1,"Ola");
        //     // console.log(companies);

        // // c)
        //     companies.push("Amazon");
        //     console.log(companies);
        

                //The End
        

//Chapter #5
            //function

    //build in function
        // console.log("Hello");
        // console.log("abc".toUpperCase());
        
    //Create itself function

        //without input
        // function myFunction()   //function defination
        // {
        //     console.log("Welcome to College!");
        //     console.log("We are learning JS");
        // }                       //no need semicolun
        // myFunction();           //use semicolon for call function
        // myFunction();

        //wihinput -> parameter pass
        // function myFunction(msg){
        //     console.log(msg);
        // }
        // myFunction("I Love JS");

        //Multi argument pass
        // function myFunction(msg,n)
        // {
        //     console.log(msg*n);  //string not mulply number
        // }
        // myFunction("I Love JS",100);            //error NaN(Not a Number) 

        //correct multi arguments
                //(1)
        // function sum(x,y)
        // {
        //     console.log(x+y);
        // }
        // sum(121,892);

                //(2)
        //return value
        // function sum(x,y)
        // {
        //     s = x+y;
        //     return s;
        // }
        // let val = sum(121,892);
        // console.log(val);

        //after return no code execute it
        // function sum(x,y)
        // {
        //     s = x+y;
        //     console.log("before");
        //     return s;
        //     console.log("after");
        // }
        // let val = sum(121,892);
        // console.log(val);

        //simple function
            // function sum(a,b)
            // {
            //     return a+b;
            // }
            // let s = sum(3,7);
            // console.log(s);

        //Arrow function
            // const arrowSum = (a,b) => {
            //     return a+b;
            // }
            // let as = arrowSum(3,7);
            // console.log(as);

        //or
        // const arrowSum = (a,b) => {
        //     console.log(a+b);
        // }
        // arrowSum(3,7);

        //const x=5;

        //multiple simple function
            // function mulply(x,y)
            // {
            //     console.log(x*y);
            // }
            // mulply(2,4);    

        //multiple arrow function
            // const multi = (x,y) => {
            //     console.log(x*y);
            // }
            // multi(2,4);

        //or
            // let multi = (x,y) => {
            //     console.log(x*y);
            // }
            // multi = 5;


        //Arrow function without input
            // const printHello = () => {
            //     console.log("Hello");
            // }
            // printHello();

        //single code
            // const printHello = () => console.log("Hello");
            // printHello();
            
    //Practice Question 
        //Question #1
            // function countVowels(str)
            // {
            //     let count = 0;
            //     for(const char of str)
            //     {
            //         //console.log(char);
            //         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u" )
            //         {
            //             count++;
            //         }
            //     }
            //     return count;
            // }
            // let num = countVowels("College");
            // console.log(num);

        //Question #2
            // const countVow = (str) => {
            //     let count = 0;
            //     for(const char of str)
            //     {
            //         //console.log(char);
            //         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u" )
            //         {
            //             count++;
            //         }
            //     }
            //     return count;
            // }
            // let n = countVow("abcd");
            // console.log("num = ",n);
            //or
            //console.log(countVow("abcd"));

        //or
             //Question #1         (without return)
            // function countVowels(str)
            // {
            //     let count = 0;
            //     for(const char of str)
            //     {
            //         //console.log(char);
            //         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u" )
            //         {
            //             count++;
            //         }
            //     }
            //     console.log(count);    
            // }
            // countVowels("College");

    //JS One function inside the other function
        // function abc()
        // {
        //     console.log("hello");
        // }
        // function myFunction(abc)
        // {
        //     return abc;
        // }
        // abc();                      //value print
        // let result = myFunction(abc);
        // console.log(result);        //defination print

    //forEach loop in normal function  -> change orignal Array
        // let arr = [1,2,3,4,5];
        // arr.forEach(function printVal(val)
        // {
        //     console.log(val);
        // });
          //gernally arrow function use for forEach loop

    //forEach loop
            //(1) way
        // let arr = [1,2,3,4,5];
        // arr.forEach((val)=>{
        //     console.log(val);
        // });
            //(2) way
        // let array = [1,2,3,4,5];

        // const arrVal = (val) => {
        //     console.log(val);
        // } 

        // array.forEach(arrVal);

        // Print String value for array
            // let arr = ["Panjab","Sindh","Balochistan"];
            // arr.forEach((val)=>{
            //     console.log(val);
            // });

        //or
        // toUpperCase 
                // (value Parameter)
            // let arr = ["Panjab","Sindh","Balochistan"];
            // arr.forEach((val)=>{
            //     console.log(val.toUpperCase());
            // });

        //Three Parameter in CallBack function
                //(value and index)
            // let arr = ["Panjab","Sindh","Balochistan"];
            // arr.forEach((val,idx)=>{
            //     console.log(val.toUpperCase(),idx);
            // });

                //(value,index,array)
            // let arr = ["Panjab","Sindh","Balochistan"];
            // arr.forEach((val,idx,arr)=>{
            // console.log(val.toUpperCase(),idx,arr);
            // });

    //Practice Question
    //Question #1
        //Square of each value (n*n)
            // let nums = [2,3,4,5,6];
            // nums.forEach((n) => {
            //     console.log(n*n);
            // });

        //or
            // let num = [2,3,4,5,6];
            // let calcSum = (n) => {
            //     console.log(n*n);
            // }
            // num.forEach(calcSum);

    //Map Method
        //Print value
            // let nums = [67,52,39];
            // nums.map((val)=>{
            //     console.log(val);
            // });

        //print copy array (real example of map meathod)
            // let nums = [67,52,39];
            // let newArr = nums.map((val)=>{
            //     return val;
            // });

            // console.log(newArr);

        //or
            // let nums = [67,52,39];
            // let newArr = nums.map((val)=>{
            //     // return val*val;
            //     return val*2;
            // });

            // console.log(newArr);

    //filter Method
        //erven num
            // let arr = [1,2,3,4,5,6,7];
            // let evenArr = arr.filter((val)=>{
            //     return val%2 === 0;
            // });
            // console.log(evenArr);

        //odd num
            // let arr = [1,2,3,4,5,6,7];
            // let evenArr = arr.filter((val)=>{
            //     return val%2 !== 0;
            // });
            // console.log(evenArr);

        //number greater than 3
            // let arr = [1,2,3,4,5,6,7];
            // let evenArr = arr.filter((val)=>{
            //     return val>3;
            // });
            // console.log(evenArr);

    //reduce Method
        //sum values
            // let arr = [1,2,3,4];
            // const output = arr.reduce((prev,curr)=>{
            //     return prev + curr;
            // });
            // console.log(output);

        //Find Largest element
            // let arr = [5,6,2,1,3];
            // const largVal = arr.reduce((prev,curr) => {
            //     return prev > curr ? prev : curr; 
            // });
            // console.log(largVal);

        //Find Smallest element
            // let arr = [5,6,2,1,3];
            // const largVal = arr.reduce((prev,curr) => {
            //     return prev < curr ? prev : curr; 
            // });
            // console.log(largVal);

    //Practice Questions
        //Question #1
            // let marks = [97,64,32,49,99,96];
            // let toppers = marks.filter((val)=>{
            //     return val > 90;
            // }); 
            // console.log("Topper Students",toppers);
            
        //Question #2
            let n = prompt("Enter a number:");
            let arr = [];
            for(let i=1; i<=n; i++)
            {
                arr[i-1] = i;
            }
            console.log(arr);

            let sum = arr.reduce((prev,curr)=>{
                return prev + curr;
            });
            console.log("sum =",sum);

            let factorial = arr.reduce((prev,curr)=>{
                return prev * curr;
            });
            console.log("Factorial",factorial);

                        //The End





         