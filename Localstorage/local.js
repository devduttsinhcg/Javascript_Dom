let btn = document.getElementById("btn")

btn.addEventListener("click", function(){
    let a = Math.floor(Math.random()*250);
    let b = Math.floor(Math.random()*250);
    let c = Math.floor(Math.random()*250);
    document.body.style.background = `linear-gradient(90deg, rgb(${a},${b},${c}), rgb(${a},${b},${c}))`

    localStorage.setItem("color", `linear-gradient(90deg, rgb(${a},${b},${c}), rgb(${a},${b},${c}))`)
    
})

let color = localStorage.getItem("color")
document.body.style.background = color






