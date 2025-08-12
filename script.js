// Attendre que le contenu du DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {

// Sélection des éléments
const colorBox = document.getElementById('color-box');
const changeColorBtn = document.getElementById('change-color-btn');

// Fonction pour générer une couleur hexadécimale aléatoire
function getRandomColor() {
const letters = '0123456789ABCDEF';
let color = '#';
for (let i = 0; i < 6; i++) {
color += letters[Math.floor(Math.random() * 16)];
}
return color;
}

// Écouteur d'événement sur le bouton
changeColorBtn.addEventListener('click', function() {
// Obtenir une nouvelle couleur aléatoire
const newColor = getRandomColor();

// Changer la couleur de fond de la boîte
colorBox.style.backgroundColor = newColor;
});

});
