

function enter() {
    const loader = document.getElementById('loader');
    const site = document.getElementById('site');
    const video = document.getElementById('bg-video');

    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 800);

    site.classList.remove('site-hidden');
    site.classList.add('site-visible');


    if (video) {
        video.muted = false;
        video.volume = 0.6;
    }
}


// Mouse ile panel tilt (sağ-sol sallama) efekti
const rightPanel = document.querySelector('.right-panel');

if (rightPanel) {
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 25;
        const y = (window.innerHeight / 2 - e.pageY) / 25;
        
        // Temel transformu sakla, hover kontrolünü CSS'e veya buraya bırak
        rightPanel.style.setProperty('--tx', `${x}deg`);
        rightPanel.style.setProperty('--ty', `${-y}deg`);
        rightPanel.style.setProperty('--mx', `${-x * 0.5}px`);
        rightPanel.style.setProperty('--my', `${-y * 0.5}px`);
        
        updatePanelTransform();
    });

    rightPanel.addEventListener('mouseenter', () => {
        rightPanel.classList.add('is-hovered');
    });

    rightPanel.addEventListener('mouseleave', () => {
        rightPanel.classList.remove('is-hovered');
    });
}

function updatePanelTransform() {
    const tx = rightPanel.style.getPropertyValue('--tx') || '0deg';
    const ty = rightPanel.style.getPropertyValue('--ty') || '0deg';
    const mx = rightPanel.style.getPropertyValue('--mx') || '0px';
    const my = rightPanel.style.getPropertyValue('--my') || '0px';
    const lift = rightPanel.classList.contains('is-hovered') ? '-15px' : '0px';

    rightPanel.style.transform = `perspective(1000px) rotateX(${ty}) rotateY(${tx}) translateX(${mx}) translateY(calc(${my} + ${lift}))`;
}

// Sol panel için hafif global parallax (daha az belirgin)
document.addEventListener('mousemove', (e) => {
    const logoWrap = document.querySelector('.logo-wrap');
    if (logoWrap) {
        const x = (window.innerWidth / 2 - e.pageX) / 150;
        const y = (window.innerHeight / 2 - e.pageY) / 150;
        logoWrap.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${-x}deg)`;
    }
});


const updateClock = () => {
    const clockEl = document.getElementById('clock');
    if (clockEl) {
        const t = new Date();
        clockEl.innerText = t.toLocaleTimeString('tr-TR');
    }
};

async function updateViews() {
    const viewEl = document.getElementById('views');
    if (!viewEl) return;
    
    // Not: CounterAPI kullanarak gerçek, kalıcı bir izlenme sayacı sağlıyoruz.
    // Her sayfa yenilendiğinde 'up' (artır) isteği gönderilir.
    const namespace = 'texanmcx_site_v1'; // Anahtarı değiştirerek sıfırlayabilirsiniz
    const key = 'views';

    try {
        const response = await fetch(`https://api.counterapi.dev/v1/${namespace}/${key}/up`);
        if (!response.ok) throw new Error();
        const data = await response.json();
        // Gelen veriyi +35 ekleyerek (başlangıç payı) ekrana yazdırıyoruz
        const totalViews = (data.count || 0) + 34; 
        viewEl.innerText = totalViews.toLocaleString();
    } catch (e) {
        console.error('Sayaç yüklenemedi:', e);
        viewEl.innerText = '35'; // Hata durumunda başlangıç rakamı
    }
}

setInterval(updateClock, 1000);
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    updateViews();
});


function showSecret() {
    const msg = document.getElementById('secret-msg');
    if (msg) {
        msg.classList.add('active');
        spawnHearts();
        setTimeout(() => {
            msg.classList.remove('active');
        }, 3000);
    }
}

function spawnHearts() {
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤';
            heart.style.left = (Math.random() * 100) + 'vw';
            heart.style.top = (Math.random() * 100) + 'vh';


            const colors = ['#ff4d4d', '#ff3366', '#ff80bf', '#ffb3d9', '#ff0000'];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1500);
        }, i * 30);
    }
}