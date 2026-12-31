// const form = document.getElementById("form");
// const message = document.getElementById("message");
// const age = document.getElementById("age");
// const password = document.getElementById("Password")
// const email = document.getElementById("Email")
// const heading = document.getElementById("heading")
// const button = document.getElementById("button")

// form.addEventListener("submit", submitted) 

// const cont = document.getElementById("cont")

// function submitted(e){
//     e.preventDefault();
    
//     let a = message.value
//     let b = age.value
//     let c = password.value
//     let d = email.value

//     cont.innerHTML=`<p> Name is ${a}.</p>
//     <p> Age is ${b}.</p>
//     <p> Password is ${c}. </p>
//     <p> Email is ${d}.</p>`
    
//     button.style.display = "none"
//     heading.value = "Submission Done"
// }



const email = document.querySelector("#email");

email.addEventListener("focus", () => {
  email.style.border = "2px solid blue";
});

email.addEventListener("blur", () => {
  email.style.border = "1px solid #ccc";
});


