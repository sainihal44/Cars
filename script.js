const cars = [

{
brand:"Toyota",
logo:"🚗",
country:"Japan",
models:["Corolla","Camry","Fortuner","Innova","Land Cruiser","Yaris"]
},

{
brand:"Honda",
logo:"🚙",
country:"Japan",
models:["City","Civic","Amaze","Accord","CR-V","WR-V"]
},

{
brand:"Hyundai",
logo:"🚘",
country:"South Korea",
models:["Creta","Venue","i20","Verna","Alcazar","Tucson"]
},

{
brand:"Tata",
logo:"🚖",
country:"India",
models:["Nexon","Harrier","Safari","Punch","Tiago","Altroz"]
},

{
brand:"Mahindra",
logo:"🚙",
country:"India",
models:["Thar","Scorpio","XUV700","Bolero","XUV300","Marazzo"]
},

{
brand:"BMW",
logo:"🏎️",
country:"Germany",
models:["3 Series","5 Series","7 Series","X1","X3","X5"]
},

{
brand:"Mercedes-Benz",
logo:"🚘",
country:"Germany",
models:["A-Class","C-Class","E-Class","S-Class","GLA","GLE"]
},

{
brand:"Audi",
logo:"🚗",
country:"Germany",
models:["A3","A4","A6","Q3","Q5","Q7"]
},

{
brand:"Ford",
logo:"🚙",
country:"USA",
models:["Mustang","Endeavour","EcoSport","Figo","Ranger","Explorer"]
},

{
brand:"Kia",
logo:"🚘",
country:"South Korea",
models:["Seltos","Sonet","Carens","EV6","Carnival","Syros"]
},

{
brand:"Volkswagen",
logo:"🚗",
country:"Germany",
models:["Polo","Virtus","Taigun","Tiguan","Passat","Jetta"]
},

{
brand:"Skoda",
logo:"🚙",
country:"Czech Republic",
models:["Slavia","Kushaq","Octavia","Superb","Kodiaq","Fabia"]
},

{
brand:"Nissan",
logo:"🚘",
country:"Japan",
models:["Magnite","Micra","Sunny","GT-R","X-Trail","Leaf"]
},

{
brand:"Renault",
logo:"🚖",
country:"France",
models:["Kwid","Triber","Kiger","Duster","Captur","Lodgy"]
},

{
brand:"Tesla",
logo:"⚡",
country:"USA",
models:["Model S","Model 3","Model X","Model Y","Cybertruck","Roadster"]
},

{
brand:"Ferrari",
logo:"🏁",
country:"Italy",
models:["Roma","SF90","812","F8","Purosangue","488 GTB"]
},

{
brand:"Lamborghini",
logo:"🏎️",
country:"Italy",
models:["Huracan","Aventador","Urus","Revuelto","Gallardo","Murcielago"]
},

{
brand:"Porsche",
logo:"🚗",
country:"Germany",
models:["911","Cayenne","Macan","Panamera","Taycan","718 Boxster"]
},

{
brand:"Suzuki",
logo:"🚙",
country:"Japan",
models:["Swift","Baleno","Fronx","Ertiga","Brezza","Jimny"]
},

{
brand:"Jeep",
logo:"🚘",
country:"USA",
models:["Compass","Wrangler","Cherokee","Grand Cherokee","Renegade","Gladiator"]
}

];

const container=document.getElementById("car-container");

function displayCars(data){

container.innerHTML="";

data.forEach(car=>{

container.innerHTML+=`

<div class="card">

<div class="logo">${car.logo}</div>

<h2>${car.brand}</h2>

<p><strong>Country:</strong> ${car.country}</p>

<h3>Popular Models</h3>

<ul>

${car.models.map(model=>`<li>${model}</li>`).join("")}

</ul>

</div>

`;

});

}

displayCars(cars);

document.getElementById("search").addEventListener("keyup",function(){

const text=this.value.toLowerCase();

const filtered=cars.filter(car=>

car.brand.toLowerCase().includes(text)

);

displayCars(filtered);

});