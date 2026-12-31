// const ids = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
// const squares = ids.map(function (id) {
//     return document.getElementById(id);
// });

// const wins = [
//     [0, 1, 2], [3, 4, 5], [6, 7, 8],
//     [0, 3, 6], [1, 4, 7], [2, 5, 8],
//     [0, 4, 8], [2, 4, 6]
// ];

// let count = 0;
// let gameOver = false;

// const message = document.createElement("p");
// message.style.color = "white"
// message.innerHTML = "X's turn";
// document.body.appendChild(message);

// const resetBtn = document.createElement("button");
// resetBtn.style.backgroundColor = "white"
// resetBtn.style.color = "black"
// resetBtn.style.borderColor = "transperent"
// resetBtn.innerHTML = "Reset";
// document.body.appendChild(resetBtn);

// function checkWinner() {
//     for (const [a, b, c] of wins) {
//         const mark = squares[a].innerHTML;
//         if (mark !== "" && mark === squares[b].innerHTML && mark === squares[c].innerHTML) {
//             return mark;
//         }
//     }
//     return null;
// }

// function handleClick(square) {
//     if (gameOver || square.innerHTML !== "") return;

//     if (count % 2 == 0) {
//         square.innerHTML = "X";
//         square.style.color = "red";
//     } else {
//         square.innerHTML = "O";
//         square.style.color = "blue";
//     }
//     count++;

//     const winner = checkWinner();
//     if (winner) {
//             message.style.color = "white"

//         message.innerHTML = winner + " wins!";
//         gameOver = true;
//     } else if (count == 9) {
//             message.style.color = "white"

//         message.innerHTML = "It's a draw!";
//         gameOver = true;
//     } else {
//         message.innerHTML = (count % 2 == 0 ? "X" : "O") + "'s turn";
//     }
// }

// squares.forEach(function (square) {
//     square.addEventListener("click", function () {
//         handleClick(square);
//     });
//     square.addEventListener("mouseover", function () {
//         square.style.backgroundColor = "#363840";
//     });
//     square.addEventListener("mouseout", function () {
//         square.style.backgroundColor = "";
//     });
// });

// resetBtn.addEventListener("click", function () {
//     squares.forEach(function (square) {
//         square.innerHTML = "";
//         square.style.color = "";
//     });
//     count = 0;
//     gameOver = false;
//     message.style.color = "white"
//     message.innerHTML = "X's turn";
// });




























let heading = document.getElementById("heading")
let divs = document.getElementsByClassName("mini")
let count = 0
let choice = document.getElementById("choice")
let w = document.getElementById("Winner")

choice.addEventListener("input", function(e){
    let value = e.target.value
    console.log(value)

    for (const cs of divs) {
    cs.addEventListener("click", function () {

        if (cs.innerHTML == "") {

            if (count % 2 == 0 && value != "O") {
                cs.innerHTML = "X"
                cs.style.color = "red"
                count++
                heading.innerHTML = "Now it's O's turn"
            }
            
            else{
                cs.style.color = "blue"
                cs.innerHTML = "O"
                count++
                heading.innerHTML = "Now it's X's turn"
            }
        }
        else{
            return
        }
        win()
        
    });
}
})

// if (value === "x" || value === "X"){
//     count = 0
// }
// else if (value === "o" || value == "O"){
//     count++
// }

for (const hover of divs) {
    hover.addEventListener("mouseover", function () {
        hover.style.backgroundColor = "#363840"

    })
    hover.addEventListener("mouseout", function () {
        hover.style.backgroundColor = ""
    })
}




let winCod = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]

function win() {
    for (let i = 0; i < winCod.length; i++) {
        let text = []
        for (let j = 0; j < 3; j++) {
            let ind = winCod[i][j]
            text[j] = divs[ind].innerHTML
        }

        if( text[0] !== "" && text[0] == text[1] && text[1] == text[2] && text[2] == text[0]){
            w.innerHTML = `${text[1]} is the WINNER.`
        }
    
    }
  
}















































// one.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         one.innerHTML = "X"
//         one.style.color = "red"
//         count++
//     }
//     else {
//         one.style.color = "blue"
//         one.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// two.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         two.innerHTML = "X"
//         one.style.color = "red"
//         count++
//     }
//     else {
//         two.style.color = "blue"
//         two.innerHTML = "O"
//         count++
//     }
// }, { once: true });


// three.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         three.innerHTML = "X"
//         three.style.color = "red"
//         count++
//     }
//     else {
//         three.style.color = "blue"
//         three.innerHTML = "O"
//         count++
//     }
// }, { once: true });


// four.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         four.innerHTML = "X"
//         four.style.color = "red"
//         count++
//     }
//     else {
//         four.style.color = "blue"
//         four.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// five.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         five.innerHTML = "X"
//         five.style.color = "red"

//         count++
//     }
//     else {
//         five.style.color = "blue"
//         five.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// six.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         six.innerHTML = "X"
//         six.style.color = "red"
//         count++
//     }
//     else {
//         six.style.color = "blue"
//         six.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// seven.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         seven.innerHTML = "X"
//         seven.style.color = "red"
//         count++
//     }
//     else {
//         seven.style.color = "blue"
//         seven.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// eight.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         eight.innerHTML = "X"
//         eight.style.color = "red"
//         count++
//     }
//     else {
//         eight.style.color = "blue"
//         eight.innerHTML = "O"
//         count++
//     }
// }, { once: true });

// nine.addEventListener("click", function () {
//     if (count % 2 == 0) {
//         nine.innerHTML = "X"
//         nine.style.color = "red"
//         count++
//     }
//     else {
//         nine.style.color = "blue"
//         nine.innerHTML = "O"
//         count++
//     }
// }, { once: true });







// one.addEventListener("mouseover", function(){
//     one.style.backgroundColor = "#363840"
// });
// one.addEventListener("mouseout", function(){
//     one.style.backgroundColor = ""
// });

// two.addEventListener("mouseover", function(){
//     two.style.backgroundColor = "#363840"
// });
// two.addEventListener("mouseout", function(){
//     two.style.backgroundColor = ""
// });

// three.addEventListener("mouseover", function(){
//     three.style.backgroundColor = "#363840"
// });
// three.addEventListener("mouseout", function(){
//     three.style.backgroundColor = ""
// });

// four.addEventListener("mouseover", function(){
//     four.style.backgroundColor = "#363840"
// });
// four.addEventListener("mouseout", function(){
//     four.style.backgroundColor = ""
// });

// five.addEventListener("mouseover", function(){
//     five.style.backgroundColor = "#363840"
// });
// five.addEventListener("mouseout", function(){
//     five.style.backgroundColor = ""
// });

// six.addEventListener("mouseover", function(){
//     six.style.backgroundColor = "#363840"
// });
// six.addEventListener("mouseout", function(){
//     six.style.backgroundColor = ""
// });

// seven.addEventListener("mouseover", function(){
//     seven.style.backgroundColor = "#363840"
// });
// seven.addEventListener("mouseout", function(){
//     seven.style.backgroundColor = ""
// });

// eight.addEventListener("mouseover", function(){
//     eight.style.backgroundColor = "#363840"
// });
// eight.addEventListener("mouseout", function(){
//     eight.style.backgroundColor = ""
// });

// nine.addEventListener("mouseover", function(){
//     nine.style.backgroundColor = "#363840"
// });
// nine.addEventListener("mouseout", function(){
//     nine.style.backgroundColor = ""
// });


