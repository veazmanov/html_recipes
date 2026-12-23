<script>
    try {
        const theme = localStorage.getItem('recipes-theme');
        if (theme === 'dark' || theme === 'light') {
            document.documentElement.dataset.theme = theme;
        }
    } catch {
        // Storage may be disabled.
    }
</script>
