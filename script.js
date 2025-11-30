const checkbox = document.getElementById("divStyle");
console.log(checkbox);

const button = document.querySelector(".button");
console.log(button);

const div = document.querySelector("#DivId");
console.log(div);

const textcolor = document.getElementById("color");
console.log(textcolor);

const textcontent = document.getElementById("content");
console.log(textcontent);

function handleInput(e) {
  const name = e.target.name;

  console.log("Inputfältet som användes: ", name);

  if (name == "content") {
    div.innerHTML = e.target.value;
  }
}

checkbox.addEventListener("change", (e) => {
  div.style.backgroundColor = textcolor.value;
});

button.addEventListener("click", (e) => {
  div.innerHTML = "";
  div.style.backgroundColor = "lightgrey";
  //div.remove();
});

textcontent.addEventListener("input", handleInput);
textcolor.addEventListener("input", handleInput);

//function handleClick(e) {
//  console.log("någonting har hänt :O", e);
//}
//textcolor.addEventListener("click", handleClick);

//function handleMouseOver() {
//  console.log("checkbox har musats över :O");
//}
//
//button.addEventListener("click", handleClick);
//
//checkbox.addEventListener("mouseover", handleMouseOver);
