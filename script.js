
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupCursor();
    setupParticles();
    setupScrollReveal();
    setupAudioPlayer();
    setupTypewriter();
    setupEventListeners();
}

function setupCursor() {
    const cursor = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
}

function setupParticles() {
    const container = document.getElementById('particles');
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'heart-particle';
        particle.innerHTML = '💜'; 
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.fontSize = (Math.random() * 20 + 10) + 'px';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}

function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150; 
            
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 
}

function setupAudioPlayer() {
    const audio = document.getElementById('loveSong');
    const toggleBtn = document.getElementById('toggleAudio');
    const playIcon = document.getElementById('playIcon');
    const visualizer = document.getElementById('visualizer');
    const btnHeroPlay = document.getElementById('btnPlayMusic');

    const startSecond = 45; 
    audio.currentTime = startSecond;

    const updateUIPlaying = () => {
        playIcon.textContent = '⏸';
        visualizer.classList.add('playing');
    };

    const updateUIPaused = () => {
        playIcon.textContent = '▶';
        visualizer.classList.remove('playing');
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(_ => {
            updateUIPlaying(); 
        }).catch(error => {
            updateUIPaused(); 
        });
    }

    const togglePlay = () => {
        if (audio.paused) {
            audio.play();
            updateUIPlaying();
        } else {
            audio.pause();
            updateUIPaused();
        }
    };

    toggleBtn.addEventListener('click', togglePlay);
    btnHeroPlay.addEventListener('click', () => {
        audio.play(); 
        updateUIPlaying();
        document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
    });
}

function setupTypewriter() {
    const textElement = document.getElementById('typewriterText');
    const content = `ถึงพี่ Mj\n
    ผมอาจจะไม่ใช่คนพูดเก่ง หรือทำอะไรที่มันดูเก่ง\n
    แต่ทุกอย่างที่ผมพยายามทำให้พี่ ก็คือความตั้งใจจริงของผมทั้งหมดเลยครับ\n\n
    ขอบคุณที่พี่ทำให้ผมขำ\n
    ขอบคุณที่ทำให้ผมอยากเป็นคนที่ดีขึ้นในทุกๆวัน\n\n
    ขอโทษที่ผมกวนตีนบ่อย\n
    ขอโทษที่ผมพึ่งส่งให้เพราะผมพึ่งทำเส็จ\n
    เมื่อไหร่พี่จะเลิกเจ้าชู้ละมองผมครับ\n\n
    เลี้ยงชาเย็นหน่อยครับ\n
    เพราะคนใดที่ถูกเจียว คือคนเดียวที่ถูกใจ`;
    
    let index = 0;

    function type() {
        if (index < content.length) {
            textElement.textContent += content.charAt(index);
            index++;
            setTimeout(type, 50); 
        }
    }

    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            type();
            observer.disconnect(); 
        }
    }, { threshold: 0.5 }); 

    observer.observe(document.getElementById('letter'));
}
function setupEventListeners() {
    const btnScroll = document.getElementById('btnScrollDown');
    const btnFinal = document.getElementById('btnFinalAction');
    const modal = document.getElementById('loveModal');

    btnScroll.addEventListener('click', () => {
        document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
    });

    btnFinal.addEventListener('click', () => {
        modal.style.display = 'flex'; 
    });
}

function closeModal() {
    document.getElementById('loveModal').style.display = 'none';
}