gsap.to('#badge', { opacity: 1, y: -10, duration: 0.5, delay: 0.2 });
gsap.to('#title', { opacity: 1, y: -15, duration: 0.6, delay: 0.4 });
gsap.to('#subtitle', { opacity: 1, duration: 0.5, delay: 0.6 });
gsap.to('#discuss-btn', { opacity: 1, duration: 0.5, delay: 0.8 });

document.getElementById('discuss-btn').addEventListener('click', () => {
    document.getElementById('discussion').classList.toggle('hidden');
});
