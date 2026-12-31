let a = Math.floor(Math.random()*100);
let input = document.getElementById("number");
let button = document.getElementById("submit");
let reset = document.getElementById("reset");
let result = document.getElementById("result");
let count = document.getElementById("count")
let b = 0

function replayAnimation(element, className) {
    element.classList.remove(className);
    // Restart the CSS animation when the player submits another guess.
    void element.offsetWidth;
    element.classList.add(className);
}

button.addEventListener("click",function(){
    b++;
    count.innerHTML = `${b}`
    replayAnimation(count, "bump");
    
    let guess = Number(input.value)
    let d = Math.abs(guess - a)

    if(guess < 0){
        result.innerHTML = "Only postive numbers are allowed."
    }
    if (d === 0){
        result.innerHTML = "Congratulations you have guessed the correct number."

    }
    else if (d === 1){
        result.innerHTML = "That is the closest you can get."

    }
    else if (d <= 5){
        result.innerHTML = "Not a bad guess, try again."
    }
    else if(d <= 10){
        result.innerHTML = "Atleast you are in range."
    }
    else{
        result.innerHTML = "Can't see you anywhere close."
    }
    replayAnimation(result, "show-result");
});

reset.addEventListener("click",()=>{
    location.reload();
})


