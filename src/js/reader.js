// Theme initialization
const theme = localStorage.getItem('theme') || 'light';
if (theme === 'dark') document.documentElement.classList.add('dark');

// Quiz completion tracking
const quizCompleted = {
    slide4: false,
    slide7: false,
    slide8: false
};

// Listen for quiz completion messages from iframes
window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'quizCompleted') {
        quizCompleted[event.data.slide] = true;
    }
});

// Slide data
const slides = [
    { title: 'Idiom Introduction', src: 'slides/slide-1.html', cue: ['Introduce the idiom and its meaning', 'Ask students about their spending habits', 'Facilitate group discussion'] },
    { title: 'Revision Dashboard', src: 'slides/slide-2.html', cue: ['Review apartment living concepts', 'Have students check correct statements', 'Discuss each answer as a class'] },
    { title: 'Utility Bill Reader', src: 'slides/slide-3.html', cue: ['Explain different types of utility bills', 'Show how to read account numbers and dates', 'Practice identifying billing information'] },
    { title: 'Video Quiz', src: 'slides/slide-4.html', cue: ['Play the banking video', 'Pause to explain key vocabulary', 'Review quiz answers together'] },
    { title: 'Banking Simulator', src: 'slides/slide-5.html', cue: ['Explain account setup process', 'Discuss required documents', 'Practice form filling'] },
    { title: 'Phonetics Practice', src: 'slides/slide-6.html', cue: ['Model correct pronunciation', 'Have students repeat phrases', 'Practice in pairs'] },
    { title: 'Vocabulary Fill-in', src: 'slides/slide-7.html', cue: ['Review banking vocabulary', 'Give hints for difficult words', 'Check answers together'] },
    { title: 'Banking Terms Quiz', src: 'slides/slide-8.html', cue: ['Test understanding of key terms', 'Provide immediate feedback', 'Clarify any confusion'] },
    { title: 'Wrap Up', src: 'slides/slide-9.html', cue: ['Review key phrases learned', 'Ask students to share takeaways', 'Preview next lesson'] }
];

let currentSlide = 0, zoom = 1.0;
const wrapper = document.getElementById('slides-wrapper');
const sidebar = document.getElementById('sidebar-list');

// Initialize slides
slides.forEach((slide, i) => {
    const div = document.createElement('div');
    div.className = 'slide';
    div.innerHTML = `<iframe src="${slide.src}"></iframe>`;
    wrapper.appendChild(div);

    const thumb = document.createElement('div');
    thumb.className = 'p-3 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3';
    thumb.innerHTML = `
        <div class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs font-black">${String(i + 1).padStart(2, '0')}</div>
        <div><p class="text-xs font-black uppercase text-slate-500 dark:text-slate-400">Slide ${i + 1}</p><p class="text-sm font-bold">${slide.title}</p></div>
    `;
    thumb.onclick = () => goToSlide(i);
    sidebar.appendChild(thumb);
});

function updateSlides() {
    document.querySelectorAll('.slide').forEach((s, i) => {
        s.classList.toggle('active', i === currentSlide);
        s.classList.toggle('prev', i < currentSlide);
    });
    document.querySelectorAll('#sidebar-list > div').forEach((t, i) => {
        t.className = i === currentSlide ? 'p-3 rounded-lg cursor-pointer bg-indigo-50 dark:bg-indigo-900 border-2 border-indigo-500 flex items-center gap-3' : 'p-3 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3';
    });
    document.getElementById('slide-index').textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    
    const cues = slides[currentSlide].cue || [];
    const cueHtml = cues.map(c => `<p>• ${c}</p>`).join('');
    document.getElementById('cue-content').innerHTML = cueHtml || '<p>No specific cues for this slide</p>';
}

function nextSlide() {
    if (currentSlide === slides.length - 1) return;
    
    if (currentSlide === slides.length - 2) {
        if (!quizCompleted.slide4 || !quizCompleted.slide7 || !quizCompleted.slide8) {
            showToast('⚠️ Please complete all quizzes before finishing the lesson!', 'error');
            return;
        }
    }
    
    currentSlide++;
    updateSlides();
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-indigo-500'
    };
    toast.className = `fixed top-8 right-8 px-6 py-4 rounded-xl shadow-2xl z-[9999] transform transition-all duration-500 ${colors[type]} text-white font-bold flex items-center gap-3`;
    toast.innerHTML = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span>${message}</span>
    `;
    toast.style.transform = 'translateX(400px)';
    document.body.appendChild(toast);
    setTimeout(() => toast.style.transform = 'translateX(0)', 10);
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function prevSlide() {
    if (currentSlide > 0) { currentSlide--; updateSlides(); }
}

function goToSlide(i) {
    currentSlide = i; updateSlides();
}

function changeZoom(delta) {
    zoom = Math.min(Math.max(0.5, zoom + delta), 2.0);
    document.getElementById('zoom-wrapper').style.transform = `scale(${zoom})`;
    document.getElementById('zoom-level').textContent = `${Math.round(zoom * 100)}%`;
}

function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else if (document.exitFullscreen) document.exitFullscreen();
}

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('translate-x-full');
    overlay.classList.toggle('hidden');
}

function toggleTheme() {
    const btn = event.currentTarget;
    btn.style.transform = 'rotate(360deg)';
    setTimeout(() => btn.style.transform = '', 300);
    
    document.documentElement.classList.toggle('dark');
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    document.querySelectorAll('iframe').forEach(iframe => {
        try {
            if (iframe.contentWindow.document.documentElement) {
                iframe.contentWindow.document.documentElement.classList.toggle('dark');
            }
        } catch(e) {}
    });
}

window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});

// Event listeners
document.getElementById('menu-btn').addEventListener('click', toggleMenu);
document.getElementById('close-menu-btn').addEventListener('click', toggleMenu);
document.getElementById('overlay').addEventListener('click', toggleMenu);
document.getElementById('theme-btn').addEventListener('click', toggleTheme);
document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
document.getElementById('prev-btn').addEventListener('click', prevSlide);
document.getElementById('next-btn').addEventListener('click', nextSlide);
document.getElementById('zoom-out-btn').addEventListener('click', () => changeZoom(-0.1));
document.getElementById('zoom-in-btn').addEventListener('click', () => changeZoom(0.1));

updateSlides();
