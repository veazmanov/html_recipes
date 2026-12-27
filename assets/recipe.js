const recipe = document.currentScript.dataset.recipe;

function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
}

function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled. */ }
}

// Count how often each recipe is used, for "Most used" on the homepage.
// Opening it counts once a day, so reloading while cooking adds nothing.
(function () {
    const uses = load('recipe-uses');
    const today = new Date().toLocaleDateString('sv'); // YYYY-MM-DD, local time
    const use = uses[recipe] || { count: 0, last: '' };
    if (use.last === today) return;
    uses[recipe] = { count: use.count + 1, last: today };
    save('recipe-uses', uses);
})();

// Task lists: Hugo renders "- [ ]" as a disabled checkbox with loose text.
// Enable it, wrap the item in a label so the text is clickable too, and
// remember what is ticked per recipe.
(function () {
    const key = 'checklist:' + recipe;
    const saved = load(key);
    document.querySelectorAll('.container li input[type="checkbox"]').forEach((box) => {
        const label = document.createElement('label');
        box.parentNode.insertBefore(label, box);
        // Stop at step photos and nested lists: clicking those shouldn't tick this item.
        while (label.nextSibling && !label.nextSibling.matches?.('ul, ol, .step-photos')) {
            label.append(label.nextSibling);
        }
        box.closest('ul, ol').classList.add('task-list');
        box.disabled = false;

        const text = label.textContent.trim();
        if (saved[text] !== undefined) box.checked = saved[text];
        box.addEventListener('change', () => {
            saved[text] = box.checked;
            save(key, saved);
        });
    });
})();

// Numbered instructions: clicking step N marks steps 1..N done.
// Clicking the last done step again steps back by one.
(function () {
    const key = 'steps:' + recipe;
    const saved = load(key);
    document.querySelectorAll('.container ol').forEach((list, listIndex) => {
        const steps = Array.from(list.children).filter((el) => el.tagName === 'LI');
        let done = saved[listIndex] || 0;
        const render = () => steps.forEach((step, i) => {
            step.classList.toggle('done', i < done);
            // Highlight the next step, but only once cooking has started.
            step.classList.toggle('current', done > 0 && i === done);
        });
        const select = (i) => {
            done = (done === i + 1) ? i : i + 1;
            saved[listIndex] = done;
            save(key, saved);
            render();
        };
        steps.forEach((step, i) => {
            step.classList.add('step');
            step.tabIndex = 0;
            step.addEventListener('click', (e) => { if (!e.target.closest('a')) select(i); });
            step.addEventListener('keydown', (e) => {
                if (e.target === step && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(i); }
            });
        });
        render();
    });
})();

// Print ingredients only: tag the title, the first section heading and the
// list under it, then hide everything else.
function printIngredients() {
    const container = document.querySelector('.container');
    const keep = [];
    const title = container.querySelector(':scope > h1');
    const heading = container.querySelector(':scope > h2');
    if (title) keep.push(title);
    if (heading) {
        keep.push(heading);
        let el = heading.nextElementSibling;
        while (el && el.tagName !== 'H2') { keep.push(el); el = el.nextElementSibling; }
    }
    keep.forEach((el) => el.classList.add('ingredients-only'));
    document.body.classList.add('print-ingredients');
    window.addEventListener('afterprint', () => {
        document.body.classList.remove('print-ingredients');
        keep.forEach((el) => el.classList.remove('ingredients-only'));
    }, { once: true });
    window.print();
}
