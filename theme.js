// Check for saved theme preference or system preference
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
    } else {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
    }
}

// Background Music Logic
document.addEventListener('DOMContentLoaded', () => {
    // Create Audio Element
    const audio = document.createElement('audio');
    audio.id = 'bg-music';
    audio.loop = true;
    audio.src = 'assets/salou.mp3';
    audio.volume = 0.5;
    document.body.appendChild(audio);

    // Create Toggle Button (Hidden initially)
    const btn = document.createElement('button');
    btn.id = 'music-toggle';
    btn.className = 'fixed bottom-4 left-4 z-50 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur shadow-lg hover:bg-white dark:hover:bg-gray-700 transition text-turismo-navy dark:text-white border border-gray-200 dark:border-gray-700 hidden';
    btn.innerHTML = `
        <svg id="icon-play" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <svg id="icon-pause" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    `;
    document.body.appendChild(btn);

    const iconPlay = btn.querySelector('#icon-play');
    const iconPause = btn.querySelector('#icon-pause');

    const updateIcon = () => {
        if (audio.paused) {
            iconPlay.classList.remove('hidden');
            iconPause.classList.add('hidden');
        } else {
            iconPlay.classList.add('hidden');
            iconPause.classList.remove('hidden');
        }
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering other click listeners
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
        updateIcon();
    });

    // Create Welcome Overlay
    const overlay = document.createElement('div');
    overlay.id = 'welcome-overlay';
    overlay.className = 'fixed inset-0 z-[100] bg-gray-900/90 backdrop-blur-md flex items-center justify-center transition-opacity duration-500';
    overlay.innerHTML = `
        <div class="text-center animate-fade-in-up">
            <div class="mb-6">
                <span class="text-6xl text-turismo-gold">✦</span>
            </div>
            <h1 class="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider">3T</h1>
            <p class="text-gray-300 text-lg mb-8 tracking-widest uppercase">L'excellence automobile</p>
            <button id="enter-site-btn" class="px-8 py-3 bg-turismo-gold text-white font-bold rounded-full hover:bg-yellow-600 transition transform hover:scale-105 shadow-lg shadow-yellow-500/20">
                ENTRER
            </button>
        </div>
    `;

    // Check if user has already interacted in this session (optional, using sessionStorage)
    if (!sessionStorage.getItem('site_entered')) {
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    } else {
        // If already entered, show controls and try to play (might still fail if reload, but less likely to annoy)
        btn.classList.remove('hidden');
        audio.play().catch(() => {
            // If autoplay fails even after "session" (e.g. reload), we might need the overlay again or just show the play button
            // For consistency, let's just show the play button paused
            updateIcon();
        });
        updateIcon();
    }

    const enterBtn = overlay.querySelector('#enter-site-btn');
    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                document.body.style.overflow = '';
                btn.classList.remove('hidden');
            }, 500);

            audio.play().then(() => {
                updateIcon();
            }).catch(e => console.error("Audio play failed", e));

            sessionStorage.setItem('site_entered', 'true');
        });
    }
});
