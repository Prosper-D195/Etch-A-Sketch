let taille = 16;
const conteneur = document.getElementById('conteneur');
const resetButton = document.getElementById('reset');

function creerGrille(taille) {
  conteneur.innerHTML = '';
  const tailleCarre = 960 / taille;
  for (let i = 0; i < taille; i++) {
    for (let j = 0; j < taille; j++) {
      const carre = document.createElement('div');
      carre.classList.add('carre');
      carre.style.width = `${tailleCarre}px`;
      carre.style.height = `${tailleCarre}px`;
      carre.addEventListener('mouseover', () => {
        carre.classList.add('active');
      });
      conteneur.appendChild(carre);
    }
  }
  conteneur.style.width = `${960}px`;
}

creerGrille(taille);

resetButton.addEventListener('click', () => {
  let nouvelleTaille = parseInt(prompt('Entrez la taille de la grille (max 100)'));
  if (isNaN(nouvelleTaille) || nouvelleTaille < 1) {
    alert('Veuillez entrer un nombre positif');
    return;
  }
  if (nouvelleTaille > 100) {
    nouvelleTaille = 100;
  }
  taille = nouvelleTaille;
  creerGrille(taille);
});