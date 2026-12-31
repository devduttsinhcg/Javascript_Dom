// localStorage.setItem("theme","hello")
// localStorage.removeItem("theme")



// localStorage.clear()



function saveTodos(todoArray){
    localStorage.setItem("ToDo", JSON.stringify(todoArray))
}

function getTodos(){
    let value = JSON.parse(localStorage.getItem("ToDo")) || []
    return value
}

let inp = document.getElementById("inp")
let btn = document.getElementById("add")

btn.addEventListener("click",function(){
    let next = getTodos()
    next.push(inp.value)
    saveTodos(next)
})

