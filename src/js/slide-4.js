document.getElementById('play-btn').addEventListener('click', () => {
    setTimeout(() => document.getElementById('quiz').classList.remove('hidden'), 1000);
});

document.getElementById('submit-quiz-btn').addEventListener('click', () => {
    const selected = document.querySelector('input[name="q1"]:checked');
    if (!selected) {
        showToast('Please select an answer', 'error');
        return;
    }
    if (selected.value === 'a') {
        showToast('✓ Correct! Great job!', 'success');
        window.parent.postMessage({ type: 'quizCompleted', slide: 'slide4' }, '*');
    } else {
        showToast('✗ Try again! Review the video', 'error');
    }
});
