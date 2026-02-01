// Get the H1 tag 
const h1Tag = document.getElementById("putNameHere");


function randomName(){
    let names = ["Daniel", "Jeff", "Raj", "Mahin", "Minh", "Sanjay", "Himanshe", "Ryan", "Nathan", "Teddy"];
    let index = Math.floor(Math.random() * 10);

    h1Tag.innerText = names[index];
}