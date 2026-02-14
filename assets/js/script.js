const ele = document.getElementById("ele1");

// función con color por defecto green
const pintar = (elemento, color = "green") => {
  elemento.style.backgroundColor = color;
};

// evento click pasando elemento y color amarillo
ele.addEventListener("click", function (event) {
  pintar(event.currentTarget, "yellow");

});
