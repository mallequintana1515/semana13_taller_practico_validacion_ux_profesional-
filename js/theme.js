/*
  ============================================================
  Archivo: js/theme.js

  Este archivo gestiona el cambio entre modo claro y oscuro.
  
  Características:
  - Detecta la preferencia del sistema operativo
  - Permite al usuario cambiar el tema manualmente
  - Guarda la preferencia en localStorage
  - Aplica la preferencia automáticamente al cargar la página
  ============================================================
*/

window.AppTheme = (() => {
  const STORAGE_KEY = 'app-theme';
  const DARK_THEME = 'dark';
  const LIGHT_THEME = 'light';

  /*
    Obtiene la preferencia guardada del usuario o la del sistema
  */
  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;

    // Detecta la preferencia del sistema operativo
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? DARK_THEME : LIGHT_THEME;
  }

  /*
    Aplica el tema al documento HTML
  */
  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === DARK_THEME) {
      html.setAttribute('data-theme', DARK_THEME);
      updateButtonLabel(true);
    } else {
      html.removeAttribute('data-theme');
      updateButtonLabel(false);
    }
  }

  /*
    Actualiza el texto del botón y el ícono según el tema actual
  */
  function updateButtonLabel(isDark) {
    const button = document.getElementById('themeToggle');
    if (button) {
      const icon = button.querySelector('.theme-toggle__icon');
      if (isDark) {
        button.setAttribute('aria-label', 'Cambiar a modo claro');
        if (icon) icon.textContent = '☀️'; // Sol para activar modo claro
      } else {
        button.setAttribute('aria-label', 'Cambiar a modo oscuro');
        if (icon) icon.textContent = '🌙'; // Luna para activar modo oscuro
      }
    }
  }

  /*
    Alterna entre tema oscuro y claro
  */
  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === DARK_THEME;
    const newTheme = isDark ? LIGHT_THEME : DARK_THEME;

    localStorage.setItem(STORAGE_KEY, newTheme);
    applyTheme(newTheme);
  }

  /*
    Inicializa el sistema de temas
  */
  function init() {
    const theme = getInitialTheme();
    applyTheme(theme);

    const button = document.getElementById('themeToggle');
    if (button) {
      button.addEventListener('click', toggleTheme);
    }

    console.info('Sistema de tema inicializado. Tema actual:', theme);
  }

  // Expone métodos públicos
  return {
    init,
    toggleTheme,
    getInitialTheme
  };
})();

// Inicializa el sistema de temas cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.AppTheme.init);
} else {
  window.AppTheme.init();
}
