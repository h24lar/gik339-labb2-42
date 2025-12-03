// Uppgift 4. Skapa variabler med DOM funktioner.
// Diven har bara ett id så den får getElementById
const checkbox = document.getElementById("divStyle");
console.log(checkbox);

// Textrutorna får en var sin variabel som definieras med Id
// Så att de kan separeras i senare funktionen.
const textcolor = document.getElementById("color");
console.log(textcolor);
const textcontent = document.getElementById("content");
console.log(textcontent);

// Query Selectors funkar liknande men använder CSS notation
// Med antingen . eller # beronde på om man vill hämta
// Id eller klass.
const button = document.querySelector(".button");
console.log(button);

const div = document.querySelector("#DivId");
console.log(div);

//Uppgift 5.  Fördefinierad funktion som hanterar input.
// function handleinput skapar handleinput och tar emot evetobjektet e.

function handleInput(e) {
  // Hämtar name attributet från inputsfältet som skiade eventet och
  // sparars i variabeln name

  const name = e.target.name;
  // console log skriver ut det som inputfältet använde

  console.log("Inputfältet som användes: ", name);
  // Kollar om det var fältet som heter content

  if (name == "content") {
    div.innerHTML = e.target.value;
    // Om ja skrivs värdet i inputfältet till div elementet
  }
}

//Uppgift 6. Eventlyssnare.
checkbox.addEventListener("change", (e) => {
  div.style.backgroundColor = textcolor.value;
});

button.addEventListener("click", (e) => {
  //div.innerHTML = "";
  //div.style.backgroundColor = "inherit";
  div.remove();
});

textcontent.addEventListener("input", handleInput);
textcolor.addEventListener("input", handleInput);
