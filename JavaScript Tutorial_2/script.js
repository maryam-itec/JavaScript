                // Chapter # 6
// let button = document.getElementById("myId");
// console.dir(button);

// let headings = document.getElementsByClassName("myClass");
// console.dir(headings);
// console.log(headings);

// let parahs = document.getElementsByTagName("p");
// console.dir(parahs);

// let elements = document.querySelector("p");
// console.dir(elements);

// let elements = document.querySelectorAll("p");
// console.dir(elements);

// let firstElements = document.querySelector(".myClass");
// console.dir(firstElements);

// let AllElements = document.querySelectorAll(".myClass");
// console.dir(AllElements);

// let element = document.querySelector("#myId");
// console.dir(element);

// let element = document.querySelector("p");
// console.dir(element);

// console.log("Hello world");

// let div = document.querySelector("div");
// console.dir(div);

// let heading = document.querySelector("h1");

// Q1:-
// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " from Apna College Students";

// Q3:-        (1)
// let divs = document.querySelectorAll(".box");
// console.dir(divs);
// console.dir(divs[0]);
// console.dir(divs[0].innerText);
// divs[0].innerText = "New Unique Value 1";
// divs[1].innerText = "New Unique Value 2";
// divs[2].innerText = "New Unique Value 3";

                // (2)  print individual array

// let divs = document.querySelectorAll(".box");

// for(element of divs)
// {
//     console.dir(element);
//     console.log(element);
//     console.log(element.innerText);
// }
// divs[0].innerText = "New Unique Value 1";
// divs[1].innerText = "New Unique Value 2";
// divs[2].innerText = "New Unique Value 3";

                // (3) using array change value

// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for(element of divs)
// {
//     element.innerText = `new uniqe value ${idx}`;
//     idx++;
// }

            // Chapter #7

// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let para = document.querySelector("p");
// console.log(para);

// let c = para.getAttribute("class");
// console.log(c);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));

// let para = document.querySelector("p");
// console.log(para.setAttribute("class","newClass"));

// let div = document.querySelector("div");

// div.style.backgroundColor = "green";
// div.style.backgroundColor = "purple";
// div.style.visibility = "hidden";

// div.style.fontSize = "26px";

// div.innerText = "Hello!";

// let newBtn = document.createElement("button");
// newBtn.innerText = "click me";
// console.dir(newBtn);

// let div = document.querySelector("div");
// div.append(newBtn);
// div.prepend(newBtn);
// div.before(newBtn);
// div.after(newBtn);

// let p = document.querySelector("p");
// p.after(newBtn);

// let headings = document.createElement("h1");
// headings.innerText = "First Heading";
// console.dir(headings);

// let div = document.querySelector("div");
// div.prepend(headings);

// let headings = document.createElement("h1");
// headings.innerText = "<i>First Heading</i>";
// document.querySelector("body").prepend(headings);
// headings.remove();

// let para = document.querySelector("p");
// para.remove();

// let newPara = document.createElement("p");
// newPara.textContent="This Text is created Dynamically";
// console.log(newPara);

// let body = document.querySelector("body");
// body.appendChild(newPara);

// let span = document.createElement("span");
// span.innerText = "Enter Your Name";
// body.appendChild(span);

// let text = document.createElement("input");
// text.setAttribute("placeholder","Your Name Here");
// text.setAttribute("type","checkbox");
// text.setAttribute("type","radio");
// body.appendChild(text);
// console.log(body);

// body.removeChild(newPara);
// body.removeChild(span);
// body.removeChild(text);

// Q1:-
// let btn = document.createElement("button");
// btn.innerText = "click me";
// console.log(btn);

// btn.style.backgroundColor = "red";
// btn.style.color = "white";

// let body = document.querySelector("body");
// body.prepend(btn);

// Q2;-
// let para = document.querySelector("p");

// chapter 8

                //Add
let btn1 = document.querySelector("#btn1");
btn1.onclick = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX,evt.clientY);
};

btn1.addEventListener("click", (evt) => {
    console.log("button was clicked");
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX,evt.clientY);
});

btn1.addEventListener("click", () => {
    console.log("button was clicked - handler2");
});


let div = document.querySelector("div");
div.onmouseover = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX,evt.clientY);
};

                // Remove
let btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", () => {
    console.log("button was clicked - handler1");
});

const handler2 = () => {
    console.log("button was clicked - handler2");
}

btn1.addEventListener("click", handler2);

btn1.addEventListener("click", () => {
    console.log("button was clicked - handler3");
});

btn1.removeEventListener("click", handler2);

// Practice Question

let modeBtn = document.querySelector("#mode");
let currMode = "light";
let body = document.querySelector("body");

modeBtn.addEventListener("click", () => {
    if(currMode === "light"){
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else {
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    
    console.log(currMode);
});