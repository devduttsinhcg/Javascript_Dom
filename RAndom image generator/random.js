const image = document.getElementById("image");
const button = document.getElementById("change");
const main = document.getElementById("main");



const hello = document.getElementById("image");
const buttons = document.querySelectorAll(".change");

const pictures = [
    "image1.jpg",
    "image2.jpg",
    "image3.jpg",
    "image4.jpg",
    "image5.jpg",
    "image6.jpg",
    "image7.jpg",
    "image8.jpg",
    "image9.jpg",
    "image10.jpg"
];

buttons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        hello.style.backgroundImage = `url('${pictures[index]}')`;
    });
});