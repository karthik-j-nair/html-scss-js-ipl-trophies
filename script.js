let main = document.querySelector("main");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let p = document.querySelector("p");
let h4 = document.querySelector("h4");
let h6 = document.querySelector("h6");
let img = document.querySelector("img");
let button = document.querySelector("button");

let teams = [
    {
        team: 'CSK',
        color: '#D8B00F',
        texClr: '#1E7FCB',
        trophies: 5,
        captain: 'MSD',
        fullname: "Chennai Super Kings",
        jersey: './csk-jersey-removebg-preview.png'
    },
    {
        team: 'MI',
        color: '#01156E',
        texClr: '#F9FFFF',
        trophies: 5,
        captain: 'Hardik Pandya',
        fullname: "Mumbai Indians",
        jersey: './mi-jersery-removebg-preview.png'
    },
    {
        team: 'DC',
        color: '#0024c5ff',
        texClr: '#FD042A',
        trophies: 0,
        captain: 'Axar Patel',
        fullname: "Delhi Capitals",
        jersey: './dc-jersey-removebg-preview.png'
    },
    {
        team: 'RR',
        color: '#EB83B5',
        texClr: '#36448D',
        trophies: 1,
        captain: 'Sanju Samson',
        fullname: "Rajasthan Royals",
        jersey: './RL-jersey-removebg-preview.png'
    },
    {
        team: 'KKR',
        color: '#695383',
        texClr: '#F9EEBE',
        trophies: 3,
        captain: 'Ajinkya Rahane',
        fullname: "Kolkata Knight Riders",
        jersey: './kkr-jersey-removebg-preview.png'
    },
    {
        team: 'RCB',
        color: '#CB2F2F',
        texClr: '#182461',
        trophies: 1,
        captain: 'Rajat Patidar',
        fullname: "Royal Challengers Bengaluru",
        jersey: './Rcb-jersey-removebg-preview.png'
    },
    {
        team: 'GT',
        color: '#77C7F2',
        texClr: '#FBDD6D',
        trophies: 1,
        captain: 'Shubman Gill',
        fullname: "Gujarat Titans",
        jersey: './GT-jersey.png'
    },
    {
        team: 'LSG',
        color: '#0156E1',
        texClr: '#FF8288',
        trophies: 0,
        captain: 'Rishabh Pant',
        fullname: "Lucknow Super Giants",
        jersey: './lsg-jersery-removebg-preview.png'
    },
    {
        team: 'PBKS',
        color: '#D71920',
        texClr: '#F9EFAD',
        trophies: 0,
        captain: 'Shreyas Iyer',
        fullname: "Punjab Kings",
        jersey: './pbks-jersey-removebg-preview.png'
    },
    {
        team: 'SRH',
        color: '#E79560',
        texClr: '#3E4152',
        trophies: 1,
        captain: 'Pat Cummins',
        fullname: "Sunrisers Hyderabad",
        jersey: './srh-jersey-removebg-preview.png'
    },
];

button.addEventListener("click",function(){

    let rndm = teams[Math.floor(Math.random()*teams.length)];

    h1.textContent = rndm.team;
    h3.textContent = rndm.captain;
    p.textContent = rndm.fullname;
    h4.textContent = rndm.trophies;
    h4.style.color = "#3c3c3c88";
    img.setAttribute("src", rndm.jersey);

    
    h1.style.color = rndm.texClr;
    h3.style.color = rndm.texClr;
    p.style.color = rndm.texClr;
    main.style.backgroundColor = rndm.color;
});
