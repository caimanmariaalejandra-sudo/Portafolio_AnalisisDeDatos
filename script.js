// scripts.js - comportamiento simple para checklist y año dinámico

document.addEventListener('DOMContentLoaded', function() {
  // Año en footer
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  // Checklist: guardar estado en localStorage
  const checkboxes = document.querySelectorAll('#skills-list input[type="checkbox"]');
  checkboxes.forEach(cb => {
    const key = 'skill_' + (cb.dataset.skill || cb.parentElement.textContent.trim());
    // cargar estado
    const saved = localStorage.getItem(key);
    if (saved === 'true') cb.checked = true;
    // escuchar cambios
    cb.addEventListener('change', () => {
      localStorage.setItem(key, cb.checked);
      updateProgress();
    });
  });

  // reset button
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      checkboxes.forEach(cb => {
        cb.checked = false;
        localStorage.removeItem('skill_' + (cb.dataset.skill || cb.parentElement.textContent.trim()));
      });
      updateProgress();
    });
  }

  updateProgress();
});

// Actualizar resumen de progreso
function updateProgress(){
  const checked = document.querySelectorAll('#skills-list input[type="checkbox"]:checked').length;
  const total = document.querySelectorAll('#skills-list input[type="checkbox"]').length;
  const progressNode = document.getElementById('progress');

  if (!progressNode) return;

  if (checked === 0) {
    progressNode.innerHTML = '<p>Ninguna habilidad marcada todavía.</p>';
  } else {
    progressNode.innerHTML = `<p>Has marcado <strong>${checked}</strong> de <strong>${total}</strong> habilidades.</p>`;
  }
}
