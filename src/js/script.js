// Discussion Toggle
function toggleDiscussion() {
    const area = document.getElementById('discussion-area');
    area.classList.toggle('hidden');
}

// Bill Reader
const bills = {
    water: { title: 'Water Bill', account: 'WAT-12345', period: 'Jan 1 - Jan 31, 2024', amount: '32.80' },
    electricity: { title: 'Electricity Bill', account: 'ELEC-67890', period: 'Jan 1 - Jan 31, 2024', amount: '78.90' },
    cable: { title: 'Cable TV Bill', account: 'CAB-54321', period: 'Jan 1 - Jan 31, 2024', amount: '45.60' }
};

function showBill(type) {
    const bill = bills[type];
    document.getElementById('bill-display').classList.remove('hidden');
    document.getElementById('bill-title').textContent = bill.title;
    document.getElementById('bill-account').textContent = bill.account;
    document.getElementById('bill-period').textContent = bill.period;
    document.getElementById('bill-amount').textContent = bill.amount;
}

// Video Player
function playVideo() {
    alert('Video playing: Paying a Bill at the Bank');
    setTimeout(() => {
        document.getElementById('quiz-area').classList.remove('hidden');
    }, 1000);
}

// Quiz Check
function checkQuiz() {
    const selected = document.querySelector('input[name="q1"]:checked');
    if (selected) {
        alert(selected.value === 'a' ? 'Correct!' : 'Try again!');
    }
}

// Banking Simulator
function submitAccount() {
    alert('Application submitted! Processing...');
}

// Text-to-Speech
function speak(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        speechSynthesis.speak(utterance);
    }
}

// Vocabulary Check
function checkVocab() {
    alert('Answers checked! Review your responses.');
}

// Terms Quiz
function checkTerm(btn, isCorrect) {
    if (isCorrect) {
        btn.classList.add('bg-green-500', 'text-white');
        btn.textContent = '✓ ' + btn.textContent;
    } else {
        btn.classList.add('bg-red-500', 'text-white');
    }
    btn.disabled = true;
}

// Complete Lesson
function completeLesson() {
    alert('Congratulations! Lesson completed. Moving to next chapter...');
}
