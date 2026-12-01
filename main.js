/*carrusel*/

$('.carrusel').slick({
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 3,
  prevArrow: '<img src="flecha-izquierda.png" alt="Previous" class="slick-arrow">',
  nextArrow: '<img src="flecha-derecha.png" alt="Next" class="slick-arrow">'
});

/*menu hamburguesa*/

let burger = document.querySelector('.burger-menu');
let nav = document.querySelector('.main-nav');
burger.addEventListener('click', function() {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

/* Cambiar color de fondo y texto */

const colores = ["#0066ff", "black", "white"];
let indiceColor = 0;

function fondo_negro() {
  alert("Cambiando color de fondo...")
  indiceColor = (indiceColor + 1) % colores.length;
  const nuevoColor = colores[indiceColor];

  document.body.style.backgroundColor = nuevoColor;

  if (nuevoColor === "white") {
    document.body.style.color = "#111111";
  } else {
    document.body.style.color = "#ffffff";
  }
}