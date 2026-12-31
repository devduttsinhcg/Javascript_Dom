const heading = document.getElementById("heading");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const output = document.getElementById("output");

btn1.addEventListener("click", function() {
  heading.innerHTML = "JavaScript is Successfully Connected!";
});

btn2.addEventListener("click", function() {
  heading.style.color = "crimson";
  heading.style.backgroundColor = "#ffe6e6";
  heading.style.fontSize = "50px"
});

btn3.addEventListener("mouseenter", function() {
  btn3.style.color = "white";
  btn3.style.backgroundColor = "black";
  output.innerHTML = "You have learned how to connect JavaScript with HTML!";
});

btn3.addEventListener("mouseleave", function() {
  output.innerHTML = "";
  btn3.style.color = "";
  btn3.style.backgroundColor = "";

});

console.log(heading)
console.log(btn1)
console.log(btn2)
console.log(btn3)
console.log(output)