let taille = 16;
const conteneur = document.getElementById('conteneur');
const resetButton = document.getElementById('reset');

function creerGrille(taille) {
 conteneur.innerHTML = '';
 for (let i = 0; i < taille; i++) {
 for (let j = 0; j < taille; j++) {
 const carre = document.createElement('div');
 carre.classList.add('carre');
 carre.addEventListener('mouseover', () => {
 carre.classList.add('active');
 });
 conteneur.appendChild(carre);
 }
 }
 conteneur.style.width = `${taille * 60}px`;
}


creerGrille(taille);

resetButton.addEventListener('click', () => {
 taille = parseInt(prompt('Entrez la taille de la grille (max 100)'));
 if (taille > 100) {
 taille = 100;
 }
 creerGrille(taille);
});