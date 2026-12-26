/* ===== Pop-up certificats ===== */

function ouvrirCert(image, titre, date, description) {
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

function toucheClavier(event) {
  if (event.key === 'Escape') {
    fermerCert();
  }
}

document.addEventListener('keydown', toucheClavier);