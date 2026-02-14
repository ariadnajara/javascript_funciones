// =============================
// PARTE 1 → click cambia a negro
// =============================

const cambiarNegro = (event) => {
  event.target.style.backgroundColor = "black";
};

document.getElementById("div1").addEventListener("click", cambiarNegro);
document.getElementById("div2").addEventListener("click", cambiarNegro);
document.getElementById("div3").addEventListener("click", cambiarNegro);
document.getElementById("div4").addEventListener("click", cambiarNegro);


// =============================
// PARTE 2 → teclado colores
// =============================

let colorGlobal = ""; // variable global
const keyDiv = document.getElementById("key");

document.addEventListener("keydown", function(event){

  // a s d → cambian color del div key
  if(event.key === "a"){
    colorGlobal = "pink";
    keyDiv.style.backgroundColor = colorGlobal;
  }
  else if(event.key === "s"){
    colorGlobal = "orange";
    keyDiv.style.backgroundColor = colorGlobal;
  }
  else if(event.key === "d"){
    colorGlobal = "skyblue";
    keyDiv.style.backgroundColor = colorGlobal;
  }

  // q w e → crean nuevos divs
  else if(event.key === "q"){
    crearDiv("purple");
  }
  else if(event.key === "w"){
    crearDiv("gray");
  }
  else if(event.key === "e"){
    crearDiv("brown");
  }

});


// función para crear divs nuevos
const crearDiv = (color) => {
  const nuevoDiv = document.createElement("div");
  nuevoDiv.style.width = "200px";
  nuevoDiv.style.height = "200px";
  nuevoDiv.style.backgroundColor = color;
  document.body.appendChild(nuevoDiv);
};
