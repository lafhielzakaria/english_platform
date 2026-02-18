document.querySelectorAll('.term-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const isCorrect = this.getAttribute('data-correct') === 'true';
        if (isCorrect) {
            this.classList.add('!bg-green-500', 'text-white');
            this.textContent = '✓ ' + this.textContent;
            showToast('Correct! Well done!', 'success');
            const allButtons = document.querySelectorAll('.term-btn');
            const allDisabled = Array.from(allButtons).every(b => b.disabled);
            if (allDisabled) {
                window.parent.postMessage({ type: 'quizCompleted', slide: 'slide8' }, '*');
            }
        } else {
            this.classList.add('!bg-red-500', 'text-white');
            showToast('Incorrect. Try again!', 'error');
        }
        this.disabled = true;
    });
});
