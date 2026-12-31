const heading = document.createElement("h2");
heading.textContent = "James Bond";





const c = document.createElement("p");
console.log(c)
c.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam est ratione cum et quo, possimus, perspiciatis obcaecati blanditiis adipisci sed ex atque impedit reprehenderit. Molestiae exercitationem iusto esse voluptates minus."

const b = document.getElementsByClassName("cont");
b[0].append(heading,c);

const d = document.createElement("p")
d.textContent = "Robert pattinson is the new James Bond."
b[0].insertBefore(d,c)

const e = document.createElement("p")
e.textContent = "Lorem"
c.replaceWith(e)

const f = document.createElement("h1")
f.textContent = "Welcome to JS DOM"
f.classList.add("class")

e.replaceWith(f)
// f.classList.remove("class")
// f.classList.toggle("class")
// f.classList.replace("class","class2")
// f.classList.toggle("class2")
// console.log(f.classList.contains("class"))



f.addEventListener("click",function(){
    f.classList.toggle("class")
    // document.body.classList.toggle("body")
})















