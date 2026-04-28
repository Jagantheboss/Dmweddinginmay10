// Prevent browser from restoring scroll position on refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// --- Particles Animation ---
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize size, position, and animation delay
        const size = Math.random() * 15 + 5 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        container.appendChild(particle);
    }
}
createParticles();


// --- Countdown Timer ---
const weddingDate = new Date("May 10, 2026 00:00:00").getTime();

const countdownTimer = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdownTimer);
        document.getElementById("countdown").innerHTML = "<h2>The Big Day is Here!</h2>";
    }
}, 1000);


// --- Music Control ---
const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");

// Ensure metadata loaded before setting time
music.addEventListener("loadedmetadata", () => {
  music.currentTime = 10; // Skip intro
});

// Try autoplay (may fail)
window.addEventListener("load", () => {
  music.volume = 0.4;

  music.play().then(() => {
    btn.innerHTML = '<i class="fas fa-pause"></i>';
  }).catch(() => {
    console.log("Autoplay blocked");
  });
});

// IMPORTANT FIX: Start on first user interaction
document.addEventListener("click", () => {
  if (music.paused) {
    music.currentTime = 10;
    music.play();
    btn.innerHTML = '<i class="fas fa-pause"></i>';
  }
}, { once: true });

// Toggle button
btn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    btn.innerHTML = '<i class="fas fa-pause"></i>';
  } else {
    music.pause();
    btn.innerHTML = '<i class="fas fa-music"></i>';
  }
});


// --- Surprise Popup ---
document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById('surprise-popup');
    const closeBtn = document.getElementById('close-popup');
    const wishesBtn = document.getElementById('send-wishes-btn');

    setTimeout(() => {
        popup.classList.add('show');
    }, 4000); // slightly delayed for more emotional impact

    const closePopup = () => popup.classList.remove('show');
    closeBtn.addEventListener('click', closePopup);
    wishesBtn.addEventListener('click', () => {
        alert("Thank you for your heartfelt blessings! 💖");
        closePopup();
    });
});


// --- Photo Gallery Logic ---
const galleryContainer = document.getElementById('gallery-container');
const loadMoreBtn = document.getElementById('load-more-btn');
let currentImageIndex = 0;
const allImages = [];

// Combine all correct image paths based on the local directory
const imagePaths = [
    "kpctur1.jpeg", "kpctur2.jpeg", "kpctur3.jpeg", "kpctur4.jpeg", 
    "kpctur5.jpeg", "kpctur6.jpeg", "kpctur7.jpeg", "kpctur8.jpeg", 
    "kpctur9.jpeg", "kpctur10.jpeg", "kpctur11.jpeg",
    "KKpicture12.jpeg", "Kpctur13.jpeg", "Kpctur14.jpeg", "kpctur15.jpeg"
];

let itemsLoaded = 0;
const itemsPerLoad = 6;

function loadImages(count) {
    const start = itemsLoaded;
    const end = Math.min(start + count, imagePaths.length);

    for (let i = start; i < end; i++) {
        const src = imagePaths[i];
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'gallery-item skeleton-loading';
        
        const img = document.createElement('img');
        img.onerror = function() {
            this.onerror = null;
            this.src = "logo.jpg"; // Fallback image if missing
        };
        img.onload = function() {
            imgWrapper.classList.remove('skeleton-loading');
            img.classList.add('loaded');
        };

        img.src = src;
        img.alt = `Gallery Image ${i + 1}`;
        img.setAttribute('loading', 'lazy'); 
        
        const globalIndex = allImages.length;
        allImages.push(img);
        
        imgWrapper.appendChild(img);
        galleryContainer.appendChild(imgWrapper);

        imgWrapper.addEventListener('click', () => {
            currentImageIndex = globalIndex;
            updateLightbox();
            document.getElementById('lightbox').classList.add('show');
        });
    }

    itemsLoaded = end;

    if (itemsLoaded >= imagePaths.length) {
        if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
    }
}

// Initial load
loadImages(itemsPerLoad);

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        loadImages(itemsPerLoad);
    });
}

function updateLightbox() {
    document.getElementById('lightbox-img').src = allImages[currentImageIndex].src;
}

document.getElementById('close-lightbox').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('show');
});

document.getElementById('prev-lightbox').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    updateLightbox();
});

document.getElementById('next-lightbox').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % allImages.length;
    updateLightbox();
});


// --- Smooth Scroll & Fade-in Animation ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// --- Scroll to Top (Logo) ---
document.getElementById("logo").onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
