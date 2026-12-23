<header class="site-masthead">
    <a class="site-logo" href="index.php"><span class="site-logo-name">Recipes</span></a>
    <label class="theme-toggle" hidden>
        <input type="checkbox" autocomplete="off"> Dark mode
    </label>
</header>
<script>
    const themeToggle = document.querySelector('.theme-toggle input');
    const systemDark = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;

    function syncThemeToggle() {
        themeToggle.checked = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
    }

    syncThemeToggle();
    themeToggle.parentElement.hidden = false;
    systemDark.addEventListener('change', syncThemeToggle);
    themeToggle.addEventListener('change', () => {
        root.dataset.theme = themeToggle.checked ? 'dark' : 'light';
        try {
            localStorage.setItem('recipes-theme', root.dataset.theme);
        } catch {
            // The selection still applies to this page.
        }
    });
</script>
