document.getElementById('check-answers-btn').addEventListener('click', () => {
    showToast('Answers: 1. signature, 2. computer system, 3. deposit');
    window.parent.postMessage({ type: 'quizCompleted', slide: 'slide7' }, '*');
});
