/* ===== Pop-up certificats ===== */
(function () {
  // Crée la pop-up une seule fois et l'ajoute à la page
  var modal = document.createElement('div');
  modal.className = 'cert-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Certificat agrandi');
  modal.innerHTML =
    '<div class="cert-modal-box">' +
      '<button type="button" class="cert-modal-close" aria-label="Fermer">&times;</button>' +
      '<img src="" alt="">' +
      '<p class="cert-modal-caption"></p>' +
    '</div>';
  document.body.appendChild(modal);

  var modalImg = modal.querySelector('img');
  var caption  = modal.querySelector('.cert-modal-caption');

  function openModal(btn) {
    var img  = btn.querySelector('img');
    var card = btn.closest('.cert-card');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    caption.textContent = card ? card.querySelector('h2').textContent : '';
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  // Délégation : marche même pour les cartes chargées après coup (data-include)
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.cert-thumb');
    if (btn) {
      openModal(btn);
      return;
    }
    if (e.target.closest('.cert-modal-close') || e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
})();