let a = document.getElementById("btn")
let hover = document.getElementById("hover")

a.addEventListener("click", func)

function func(){
    let a = Math.floor(Math.random()*250);
    let b = Math.floor(Math.random()*250);
    let c = Math.floor(Math.random()*250);
    document.body.style.background = `linear-gradient(90deg, rgb(${a},${b},${c}), rgb(${a},${b},${c}))`
}

let inp = document.getElementById("KEY")

inp.addEventListener("keydown", hello)

function hello(press){
    if(press.key === "Enter"){
        let a = Math.floor(Math.random()*250);
        let b = Math.floor(Math.random()*250);
        let c = Math.floor(Math.random()*250);
        document.body.style.background = `linear-gradient(90deg, rgb(${a},${b},${c}), rgb(${a},${b},${c}))`
    }

}

hover.addEventListener("mouseover", function(){
    hover.style.backgroundColor = "red"
})

hover.addEventListener("mouseout", function(){
    hover.style.backgroundColor = ""
})



















// hover.addEventListener("mouseover", function(){
//     hover.style.backgroundColor = "red"
//     hover.innerHTML = "James Bond"
//     hover.style.boxShadow = "8px 8px 90px rgba(0,0,0,0.2)";
//     console.log("hello")
// });  

// hover.addEventListener("mouseout", function(){
//     hover.style.backgroundColor = ""
//     hover.innerHTML = "Bond"
//     hover.style.boxShadow = "none";

// });

// const targetElement = document.getElementById("my-element");

// targetElement.addEventListener("contextmenu", (e) => {
//   e.preventDefault(); // Prevents the default browser right-click menu
//   console.log("Right-click intercepted at:", e.clientX, e.clientY);
// });

