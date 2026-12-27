/* ===== Pop-up certificats ===== */

function ouvrirCert(image, titre, date, description) {
  // Sur l'accueil, on enlève le "../" (dansPages vient de main.js)
  if (!dansPages) {
    image = image.replace('../', '');
  }

  document.getElementById('modal-img').src = image;
  document.getElementById('modal-img').alt = titre;
  document.getElementById('modal-titre').textContent = titre;
  document.getElementById('modal-date').textContent = date;
  document.getElementById('modal-desc').textContent = description;
  document.getElementById('modal').style.display = 'flex';
}

function fermerCert() {
  document.getElementById('modal').style.display = 'none';
}