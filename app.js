// ===============================
// USER STORAGE
// ===============================

let users = JSON.parse(localStorage.getItem("users")) || []
let foods = JSON.parse(localStorage.getItem("foods")) || []
let requests = JSON.parse(localStorage.getItem("requests")) || []

// ===============================
// SIGNUP
// ===============================

function signup(){

let role=document.getElementById("signupRole").value
let email=document.getElementById("signupEmail").value
let password=document.getElementById("signupPassword").value

let user={role,email,password}

users.push(user)

localStorage.setItem("users",JSON.stringify(users))

alert("Account Created")

window.location="index.html"

}

// ===============================
// LOGIN
// ===============================

function login(){

let role=document.getElementById("role").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

let user=users.find(u=>u.email==email && u.password==password && u.role==role)

if(user){

localStorage.setItem("currentRole",role)

window.location="dashboard.html"

}

else{

alert("Invalid Login")

}

}

// ===============================
// DASHBOARD ROLE CONTROL
// ===============================

window.onload=function(){

let role=localStorage.getItem("currentRole")

let hotelPanel=document.getElementById("hotelPanel")
let ngoPanel=document.getElementById("ngoPanel")
let volunteerPanel=document.getElementById("volunteerPanel")

if(role=="hotel"){

document.getElementById("title").innerText="Hotel Dashboard"
ngoPanel.style.display="none"
volunteerPanel.style.display="none"
showHistory()

}

if(role=="ngo"){

document.getElementById("title").innerText="NGO Dashboard"
hotelPanel.style.display="none"
volunteerPanel.style.display="none"
loadFood()

}

if(role=="volunteer"){

document.getElementById("title").innerText="Volunteer Dashboard"
hotelPanel.style.display="none"
ngoPanel.style.display="none"
loadRequests()

}

}

// ===============================
// LOGOUT
// ===============================

function logout(){

localStorage.removeItem("currentRole")

window.location="index.html"

}

// ===============================
// OPEN MAP
// ===============================

function openMap(){

window.open("https://www.google.com/maps","_blank")

}

// ===============================
// HOTEL ADD FOOD
// ===============================

function addFood(){

let hotel=document.getElementById("hotelName").value
let food=document.getElementById("foodName").value
let qty=document.getElementById("quantity").value
let expiry=document.getElementById("expiryTime").value
let location=document.getElementById("locationLink").value

if(hotel==""||food==""||qty==""||location==""||expiry==""){

alert("Fill all fields")
return

}

let donation={hotel,food,qty,expiry,location,status:"available"}

foods.push(donation)

localStorage.setItem("foods",JSON.stringify(foods))

alert("Donation Added")

showHistory()

}

// ===============================
// HOTEL HISTORY
// ===============================

function showHistory(){

let list=document.getElementById("hotelHistory")
if(!list)return

list.innerHTML=""

foods.forEach(f=>{

let li=document.createElement("li")

li.innerHTML=`

<strong>${f.food}</strong> serves ${f.qty}
<br>
Expiry: ${new Date(f.expiry).toLocaleString()}
<br>
<a href="${f.location}" target="_blank">View Location</a>

`

list.appendChild(li)

})

}

// ===============================
// NGO LOAD FOOD
// ===============================

function loadFood(){

let list=document.getElementById("foodList")
if(!list)return

list.innerHTML=""

foods.forEach((f,i)=>{

if(f.status=="available"){

let li=document.createElement("li")

li.innerHTML=`

<strong>${f.hotel}</strong> donated ${f.food}
<br>
Serves: ${f.qty}
<br>
Expiry: ${new Date(f.expiry).toLocaleString()}
<br><br>

<button onclick="collectFood(${i})">Collect</button>
<button onclick="requestVolunteer(${i})">Request Volunteer</button>

<a href="${f.location}" target="_blank">
<button>Open Location</button>
</a>

`

list.appendChild(li)

}

})

}

// ===============================
// NGO COLLECT
// ===============================

function collectFood(index){

foods[index].status="collected"

localStorage.setItem("foods",JSON.stringify(foods))

alert("Food Collected")

location.reload()

}


// ===============================
// REQUEST VOLUNTEER
// ===============================

function requestVolunteer(index){

requests.push(foods[index])

localStorage.setItem("requests",JSON.stringify(requests))

alert("Volunteer Requested")

}

// ===============================
// VOLUNTEER LOAD
// ===============================

function loadRequests(){

let list=document.getElementById("requests")
if(!list)return

list.innerHTML=""

requests.forEach((r,i)=>{

let li=document.createElement("li")

li.innerHTML=`

Pickup <strong>${r.food}</strong> from ${r.hotel}
<br>
Serves: ${r.qty}
<br>
Expiry: ${new Date(r.expiry).toLocaleString()}
<br><br>

<button onclick="pickup(${i})">Accept Pickup</button>

<a href="${r.location}" target="_blank">
<button>Navigate</button>
</a>

`

list.appendChild(li)

})

}

// ===============================
// PICKUP
// ===============================

function pickup(index){

let expiry=new Date(requests[index].expiry)

let otpExpiry=new Date(expiry.getTime()-30*60000)

let otp=Math.floor(1000+Math.random()*9000)

alert(
"Pickup OTP: "+otp+
"\nValid Until: "+otpExpiry.toLocaleString()
)

requests.splice(index,1)

localStorage.setItem("requests",JSON.stringify(requests))

location.reload()

}