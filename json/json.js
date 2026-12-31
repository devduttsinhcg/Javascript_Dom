
const people = [
    { "id": 1, "name": "Aarav Patel", "age": 24, "contact": "+91 98250 10001", "image": "https://randomuser.me/api/portraits/men/21.jpg" },
    { "id": 2, "name": "Priya Sharma", "age": 27, "contact": "+91 98250 10002", "image": "https://randomuser.me/api/portraits/men/11.jpg" },
    {
        "id": 3, "name": "Rohan Verma", "age": 31, "contact": "+91 98250 10003", "image": "https://randomuser.me/api/portraits/men/29.jpg"
    },
    {
        "id": 4,
        "name": "Neha Gupta",
        "age": 22,
        "contact": "+91 98250 10004",
        "image": "https://randomuser.me/api/portraits/men/85.jpg"
    },
    {
        "id": 5,
        "name": "Vikram Singh",
        "age": 29,
        "contact": "+91 98250 10005",
        "image": "https://randomuser.me/api/portraits/men/26.jpg"
    },
    {
        "id": 6,
        "name": "Ananya Joshi",
        "age": 25,
        "contact": "+91 98250 10006",
        "image": "https://randomuser.me/api/portraits/men/52.jpg"
    },
    {
        "id": 7,
        "name": "Karan Mehta",
        "age": 34,
        "contact": "+91 98250 10007",
        "image": "https://randomuser.me/api/portraits/men/80.jpg"
    },
    {
        "id": 8,
        "name": "Sneha Desai",
        "age": 26,
        "contact": "+91 98250 10008",
        "image": "https://randomuser.me/api/portraits/men/72.jpg"
    },
    {
        "id": 9,
        "name": "Aditya Shah",
        "age": 28,
        "contact": "+91 98250 10009",
        "image": "https://randomuser.me/api/portraits/men/27.jpg"
    },
    {
        "id": 10,
        "name": "Kavya Nair",
        "age": 23,
        "contact": "+91 98250 10010",
        "image": "https://randomuser.me/api/portraits/men/78.jpg"
    },
    {
        "id": 11,
        "name": "Siddharth Rao",
        "age": 30,
        "contact": "+91 98250 10011",
        "image": "https://randomuser.me/api/portraits/men/95.jpg"
    },
    {
        "id": 12,
        "name": "Pooja Trivedi",
        "age": 29,
        "contact": "+91 98250 10012",
        "image": "https://randomuser.me/api/portraits/men/89.jpg"
    },
    {
        "id": 13,
        "name": "Rahul Kapoor",
        "age": 35,
        "contact": "+91 98250 10013",
        "image": "https://randomuser.me/api/portraits/men/23.jpg"
    },
    {
        "id": 14,
        "name": "Divya Menon",
        "age": 24,
        "contact": "+91 98250 10014",
        "image": "https://randomuser.me/api/portraits/men/20.jpg"
    },
    {
        "id": 15,
        "name": "Arjun Malhotra",
        "age": 32,
        "contact": "+91 98250 10015",
        "image": "https://randomuser.me/api/portraits/men/78.jpg"
    },
    {
        "id": 16,
        "name": "Meera Iyer",
        "age": 27,
        "contact": "+91 98250 10016",
        "image": "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        "id": 17,
        "name": "Nikhil Jain",
        "age": 21,
        "contact": "+91 98250 10017",
        "image": "https://randomuser.me/api/portraits/men/94.jpg"
    },
    {
        "id": 18,
        "name": "Riya Choudhary",
        "age": 26,
        "contact": "+91 98250 10018",
        "image": "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
        "id": 19,
        "name": "Varun Agarwal",
        "age": 33,
        "contact": "+91 98250 10019",
        "image": "https://randomuser.me/api/portraits/men/14.jpg"
    },
    {
        "id": 20,
        "name": "Tanvi Kulkarni",
        "age": 25,
        "contact": "+91 98250 10020",
        "image": "https://randomuser.me/api/portraits/men/8.jpg"
    },
    {
        "id": 21,
        "name": "Manish Tiwari",
        "age": 38,
        "contact": "+91 98250 10021",
        "image": "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        "id": 22,
        "name": "Shruti Bansal",
        "age": 28,
        "contact": "+91 98250 10022",
        "image": "https://randomuser.me/api/portraits/men/71.jpg"
    },
    {
        "id": 23,
        "name": "Abhishek Pandey",
        "age": 30,
        "contact": "+91 98250 10023",
        "image": "https://randomuser.me/api/portraits/men/36.jpg"
    },
    {
        "id": 24,
        "name": "Nandini Pillai",
        "age": 22,
        "contact": "+91 98250 10024",
        "image": "https://randomuser.me/api/portraits/men/34.jpg"
    },
    {
        "id": 25,
        "name": "Harshil Parekh",
        "age": 27,
        "contact": "+91 98250 10025",
        "image": "https://randomuser.me/api/portraits/men/24.jpg"
    },
    {
        "id": 26,
        "name": "Isha Chatterjee",
        "age": 24,
        "contact": "+91 98250 10026",
        "image": "https://randomuser.me/api/portraits/men/41.jpg"
    },
    {
        "id": 27,
        "name": "Pranav Bhatt",
        "age": 31,
        "contact": "+91 98250 10027",
        "image": "https://randomuser.me/api/portraits/men/47.jpg"
    },
    {
        "id": 28,
        "name": "Simran Kaur",
        "age": 26,
        "contact": "+91 98250 10028",
        "image": "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
        "id": 29,
        "name": "Deepak Yadav",
        "age": 36,
        "contact": "+91 98250 10029",
        "image": "https://randomuser.me/api/portraits/men/82.jpg"
    },
    {
        "id": 30,
        "name": "Aditi Saxena",
        "age": 23,
        "contact": "+91 98250 10030",
        "image": "https://randomuser.me/api/portraits/men/51.jpg"
    },
    {
        "id": 31,
        "name": "Yash Modi",
        "age": 25,
        "contact": "+91 98250 10031",
        "image": "https://randomuser.me/api/portraits/men/87.jpg"
    },
    {
        "id": 32,
        "name": "Swati Mishra",
        "age": 29,
        "contact": "+91 98250 10032",
        "image": "https://randomuser.me/api/portraits/men/33.jpg"
    },
    {
        "id": 33,
        "name": "Gaurav Sinha",
        "age": 34,
        "contact": "+91 98250 10033",
        "image": "https://randomuser.me/api/portraits/men/95.jpg"
    },
    {
        "id": 34,
        "name": "Kritika Verma",
        "age": 21,
        "contact": "+91 98250 10034",
        "image": "https://randomuser.me/api/portraits/men/80.jpg"
    },
    {
        "id": 35,
        "name": "Chirag Amin",
        "age": 28,
        "contact": "+91 98250 10035",
        "image": "https://randomuser.me/api/portraits/men/5.jpg"
    },
    {
        "id": 36,
        "name": "Bhavna Solanki",
        "age": 32,
        "contact": "+91 98250 10036",
        "image": "https://randomuser.me/api/portraits/men/63.jpg"
    },
    {
        "id": 37,
        "name": "Saurabh Dubey",
        "age": 30,
        "contact": "+91 98250 10037",
        "image": "https://randomuser.me/api/portraits/men/34.jpg"
    },
    {
        "id": 38,
        "name": "Pallavi Gokhale",
        "age": 27,
        "contact": "+91 98250 10038",
        "image": "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
        "id": 39,
        "name": "Tushar Deshmukh",
        "age": 33,
        "contact": "+91 98250 10039",
        "image": "https://randomuser.me/api/portraits/men/18.jpg"
    },
    {
        "id": 40,
        "name": "Aarti Chauhan",
        "age": 25,
        "contact": "+91 98250 10040",
        "image": "https://randomuser.me/api/portraits/men/12.jpg"
    },
    {
        "id": 41,
        "name": "Kunal Sethi",
        "age": 29,
        "contact": "+91 98250 10041",
        "image": "https://randomuser.me/api/portraits/men/58.jpg"
    },
    {
        "id": 42,
        "name": "Mansi Raval",
        "age": 24,
        "contact": "+91 98250 10042",
        "image": "https://randomuser.me/api/portraits/men/61.jpg"
    },
    {
        "id": 43,
        "name": "Vivek Srivastava",
        "age": 37,
        "contact": "+91 98250 10043",
        "image": "https://randomuser.me/api/portraits/men/44.jpg"
    },
    {
        "id": 44,
        "name": "Nidhi Arora",
        "age": 26,
        "contact": "+91 98250 10044",
        "image": "https://randomuser.me/api/portraits/men/79.jpg"
    },
    {
        "id": 45,
        "name": "Dhruv Thakkar",
        "age": 22,
        "contact": "+91 98250 10045",
        "image": "https://randomuser.me/api/portraits/men/12.jpg"
    },
    {
        "id": 46,
        "name": "Sakshi Hegde",
        "age": 28,
        "contact": "+91 98250 10046",
        "image": "https://randomuser.me/api/portraits/men/81.jpg"
    },
    {
        "id": 47,
        "name": "Mohit Bhatia",
        "age": 31,
        "contact": "+91 98250 10047",
        "image": "https://randomuser.me/api/portraits/men/41.jpg"
    },
    {
        "id": 48,
        "name": "Jhanvi Pandya",
        "age": 23,
        "contact": "+91 98250 10048",
        "image": "https://randomuser.me/api/portraits/men/85.jpg"
    },
    {
        "id": 49,
        "name": "Akash Kulkarni",
        "age": 35,
        "contact": "+91 98250 10049",
        "image": "https://randomuser.me/api/portraits/men/17.jpg"
    },
    {
        "id": 50,
        "name": "Trisha Bose",
        "age": 27,
        "contact": "+91 98250 10050",
        "image": "https://randomuser.me/api/portraits/men/73.jpg"
    }
];



// const main = document.getElementById("main");

// for (let i = 0; i < people.length; i++) {
//     console.log(people[i]);

//     let card = document.createElement("table");
//     card.border = "1"
//     card.classList.add("card");
//     let tr1 = document.createElement("tr");
//     let tr2 = document.createElement("tr");

//     let th1 = document.createElement("th");
//     let th2 = document.createElement("th");
//     let th3 = document.createElement("th");
//     let th4 = document.createElement("th");

//     th1.textContent = "Name";
//     th2.textContent = "Age";
//     th3.textContent = "Contact";
//     th4.textContent = "Actions"

//     let td1 = document.createElement("td");
//     let td2 = document.createElement("td");
//     let td3 = document.createElement("td");
//     let td4 = document.createElement("td")
//     let change = document.createElement("button")

//     td1.textContent = people[i].name;
//     td2.textContent = people[i].age;
//     td3.textContent = people[i].contact;
//     td4.appendChild(change)
//     change.textContent = "Edit";



//     change.addEventListener("click", function () {
//         let newName = prompt("Enter a new name:", people[i].name);
//         let newAge = prompt("Enter a new age:", people[i].age);
//         let newContact = prompt("Enter a new contact:", people[i].contact);

//         if (newName !== null && newName.trim() !== "") {
//             td1.textContent = newName;
//             people[i].name = newName;
//         }

//         if (newAge !== null && newAge.trim() !== "") {
//             td2.textContent = newAge;
//             people[i].age = newAge;
//         }

//         if (newContact !== null && newContact.trim() !== "") {
//             td3.textContent = newContact;
//             people[i].contact = newContact;
//         }
//     });


//     tr1.append(th1, th2, th3, th4)
//     tr2.append(td1, td2, td3, td4)
//     card.append(tr1, tr2);
//     main.append(card);
// };

localStorage.setItem("names", JSON.stringify(people))
let a = localStorage.getItem("names")
console.log(JSON.parse(a))

for(let k = 0; k<people.length; k++){
    let names = []
}
const main = document.getElementById("main");

function renderTable() {
    // 1. Create ONE table outside the loop
    main.innerHTML = `
    <table border="1" cellpadding="10" cellspacing="0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Profile Photo</th>
          <th>Name</th>
          <th>Age</th>
          <th>Contact</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody id="tableBody"></tbody>
    </table>
  `;

const tbody = document.getElementById("tableBody");

// 2. Add one row (<tr>) per person into the single table
people.forEach((person) => {
    const tr = document.createElement("tr");
    

    tr.innerHTML = `
      <td>${person.id}</td>
      <td><img src="${person.image}" width="100" height="100" alt="profile" style="border-radius: 50%"></td>
      <td>${person.name}</td>
      <td>${person.age}</td>
      <td>${person.contact}</td>
      <td><button class="edit-btn">Edit</button></td>
    `;

    // 3. Update the object in the array and re-render the table
        tr.querySelector(".edit-btn").addEventListener("click", () => {
            
            
            const newName = prompt("Edit Name:", person.name);
            const newAge = prompt("Edit Age:", person.age);

            if (newName !== null && newName.trim() !== "") {
                person.name = newName.trim();
            }
            if (newAge !== null && newAge.trim() !== "" && !isNaN(newAge)) {
                person.age = Number(newAge);
            }

            renderTable();
        });

    tbody.appendChild(tr);
    
    });
}


renderTable();



