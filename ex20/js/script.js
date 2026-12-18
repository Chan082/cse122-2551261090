(function () {
    'use strict';

    const image = document.getElementById('effect-image');
    const buttons = Array.from(document.querySelectorAll('.effect-btn'));

    if (!image || buttons.length === 0) {
        return;
    }

    const selectEffect = (button) => {
        const effectName = button.dataset.effect;

        // Avoid reapplying the same active effect.
        if (button.classList.contains('is-active') && image.classList.contains(`effect-${effectName}`)) {
            return;
        }

        buttons.forEach((btn) => {
            btn.classList.remove('is-active');
            btn.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');

        // Replace effect class so CSS transition runs smoothly.
        image.className = 'effect-image';
        void image.offsetWidth;
        image.classList.add(`effect-${effectName}`);
    };

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            selectEffect(button);
        });
    });

    // Default: Gray selected on page load.
    const defaultButton = document.querySelector('.effect-btn[data-effect="gray"]');
    if (defaultButton) {
        selectEffect(defaultButton);
    }
})();
