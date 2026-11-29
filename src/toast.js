// CopieP — message « Copié ».
'use strict';

const toast = document.getElementById('toast');

// Relance l'animation à chaque copie, même si la précédente n'est pas finie.
window.__TAURI__.event.listen('toast-show', () => {
  toast.classList.remove('show');
  void toast.offsetWidth;
  toast.classList.add('show');
});
