// loader
window.addEventListener("load", () => {
    document.querySelector(".loader").style.opacity = "0";
    setTimeout(() => {
        document.querySelector(".loader").style.display = "none";
    }, 800);
});

// 3D medical grid
const canvas = document.getElementById("grid");
const ctx = canvas.getContext("2d");
let w, h;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

const points = [];
for (let i = 0; i < 60; i++) {
    points.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
    });
}

function animate() {
    ctx.clearRect(0, 0, w, h);
    
    points.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        
        points.forEach(p2 => {
            let dx = p.x - p2.x;
            let dy = p.y - p2.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 140) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = "rgba(255,255,255,.15)";
                ctx.stroke();
            }
        });
    });
    
    requestAnimationFrame(animate);
}

animate();

// animated numbers
const numbers = document.querySelectorAll(".number");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let el = entry.target;
            let target = +el.dataset.value;
            let start = 0;
            let step = target / 60;
            
            let interval = setInterval(() => {
                start += step;
                if (start >= target) {
                    el.innerText = target + "+";
                    clearInterval(interval);
                } else {
                    el.innerText = Math.floor(start);
                }
            }, 30);
            
            observer.unobserve(el);
        }
    });
}, { threshold: 0.5 });

numbers.forEach(n => observer.observe(n));

// copy phone number
const phoneElement = document.getElementById("phoneNumber");
const phoneNumber = "+7 (911) 210-83-72"; // замените на реальный номер

phoneElement.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(phoneNumber);
        phoneElement.classList.add("copied");
        phoneElement.textContent = "Скопировано!";
        
        setTimeout(() => {
            phoneElement.classList.remove("copied");
            phoneElement.textContent = phoneNumber;
        }, 2000);
    } catch (err) {
        alert("Не удалось скопировать номер");
    }
});

// smooth scroll for navigation links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = 60;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// hero button mailto
document.querySelector(".hero-button").addEventListener("click", () => {
    window.location.href = "mailto:info.vitatex@gmail.com";
});