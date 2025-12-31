const grid = document.getElementById("flex-grid");
const clear = document.querySelector(".clear");
const submit = document.querySelector(".submit");
const gridSizeVal = document.querySelector("#gridSizeVal");
const alert = document.querySelector(".alert");

let gridSize = 16; 



function createDiv(grid) {
let multiGridSize = gridSize * gridSize;
  for (let i = 0; i < multiGridSize  ; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    //cell.textContent = i;
    grid.appendChild(cell);
  }

   document.querySelectorAll(".cell").forEach((cell) => {
    cell.style.width= "calc(100% /"+gridSize+")";
    cell.style.height=  "calc(100% /"+gridSize+")";
   
  });
}


createDiv(grid);


function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}



// Event delegation
grid.addEventListener("mouseover", (event) => {
  if (
    event.target.classList.contains("cell") &&
    event.target.style.backgroundColor === ""
  ) {
    event.target.style.backgroundColor = getRandomColor();

     // setTimeout(() => {
    //   event.target.style.backgroundColor = "";
    // }, 400);
  }
});

clear.addEventListener("click", ()=>{
 document.querySelectorAll(".cell").forEach((cell) => {
    cell.style.backgroundColor = "";
  });
})




submit.addEventListener("click", () => {
  gridSize = parseInt(gridSizeVal.value, 10);
  if(gridSize>100){
      alert.innerHTML = "Grid has to be less than 100x100";
      return;

  }

  // basic validation
  if (Number.isNaN(gridSize) || gridSize < 1) return;

  // remove existing cells
  grid.innerHTML = "";
  alert.innerHTML = "";
  // create new grid once
  createDiv(grid);
});
    

