let plus = document.getElementById("plus")
let minus = document.getElementById("minus")
let reset= document.getElementById("reset")
let number = document.getElementById("number")
let hello = document.getElementById("div")
let a = 0
plus.addEventListener("click",function(){
    a++;
    number.innerHTML = `${a}`
    let e = Math.floor(Math.random()*250);
    let b = Math.floor(Math.random()*250);
    let c = Math.floor(Math.random()*250);
    hello.style.background = `linear-gradient(10deg, rgb(${e},${b},${c}), rgb(${e},${b},${c}))`

});

minus.addEventListener("click",function(){
    a--;
    number.innerHTML = `${a}`
    if (a<0){
        a = "0"
        number.innerHTML = `${a}`
    }
    let e = Math.floor(Math.random()*250);
    let b = Math.floor(Math.random()*250);
    let c = Math.floor(Math.random()*250);
    hello.style.background = `linear-gradient(90deg, rgb(${e},${b},${c}), rgb(${e},${b},${c}))`
});

reset.addEventListener("click",function(){
    a = 0;
    number.innerHTML = `${a}`
});

plus.addEventListener("mouseover",function(){
    plus.style.backgroundColor = "green"
})

plus.addEventListener("mouseout",function(){
    plus.style.backgroundColor = "black"
})

minus.addEventListener("mouseover",function(){
    minus.style.backgroundColor = "red"
})

minus.addEventListener("mouseout",function(){
    minus.style.backgroundColor = "black"
})

reset.addEventListener("mouseover",function(){
    reset.style.backgroundColor = "grey"
    reset.style.color = "black"
})

reset.addEventListener("mouseout",function(){
    reset.style.backgroundColor = "black"
    reset.style.color = "white"
})
