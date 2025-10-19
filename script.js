// 네비게이션 바 스크롤 효과
const navbar = document.getElementById('navbar');
let scrollDirection = 0;
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 스크롤 방향 감지
    if (scrollTop > lastScrollTop) {
        scrollDirection = 1; // 아래로
    } else {
        scrollDirection = -1; // 위로
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    
    // 스크롤 시 네비게이션 스타일 변경
    if (scrollTop > 0) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 햄버거 메뉴
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const body = document.body;

hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('active');
    
    if (isOpen) {
        mobileMenu.classList.remove('active');
        body.style.overflow = '';
    } else {
        mobileMenu.classList.add('active');
        body.style.overflow = 'hidden';
    }
    
    // 햄버거 아이콘 애니메이션
    hamburger.classList.toggle('active');
});

// 모바일 메뉴 링크 클릭 시 메뉴 닫기
const mobileLinks = document.querySelectorAll('.mobile-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        body.style.overflow = '';
    });
});

// ESC 키로 모바일 메뉴 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        body.style.overflow = '';
    }
});

// 외부 클릭 시 모바일 메뉴 닫기
document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        body.style.overflow = '';
    }
});

// 스무스 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer를 사용한 페이드인 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 애니메이션 적용할 요소들
const fadeElements = document.querySelectorAll(
    '.hero > .container, section > .container, .strength-item, .goal-card, .featured-project'
);

fadeElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(el);
});

// 활성 네비게이션 링크 하이라이트
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const highlightNav = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--green)';
                } else {
                    link.style.color = 'var(--lightest-slate)';
                }
            });
        }
    });
};

window.addEventListener('scroll', highlightNav);

// 로드 애니메이션
window.addEventListener('load', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
    }
    
    // 프로필 이미지 로드 애니메이션
    const profileImg = document.querySelector('.profile-img');
    if (profileImg) {
        profileImg.style.opacity = '0';
        profileImg.style.transform = 'scale(0.9)';
        
        profileImg.addEventListener('load', () => {
            setTimeout(() => {
                profileImg.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                profileImg.style.opacity = '1';
                profileImg.style.transform = 'scale(1)';
            }, 300);
        });
        
        // 이미지가 이미 로드된 경우
        if (profileImg.complete) {
            setTimeout(() => {
                profileImg.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                profileImg.style.opacity = '1';
                profileImg.style.transform = 'scale(1)';
            }, 300);
        }
    }
});

// 타이핑 효과 (선택사항)
const heroName = document.querySelector('.hero-name');
if (heroName && window.innerWidth > 768) {
    const text = heroName.textContent;
    heroName.textContent = '';
    heroName.style.opacity = '1';
    
    let index = 0;
    const typeSpeed = 100;
    
    function type() {
        if (index < text.length) {
            heroName.textContent += text.charAt(index);
            index++;
            setTimeout(type, typeSpeed);
        }
    }
    
    setTimeout(type, 500);
}

// 커서 효과 추가
const createCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 40px;
        height: 40px;
        border: 2px solid var(--green);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.3s ease;
        opacity: 0;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    
    function animate() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.1;
        cursorY += dy * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // 링크 호버 시 커서 확대
    const links = document.querySelectorAll('a, button, .hamburger');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.backgroundColor = 'rgba(100, 255, 218, 0.1)';
        });
        
        link.addEventListener('mouseleave', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.backgroundColor = 'transparent';
        });
    });
};

// 데스크톱에서만 커서 효과 활성화
if (window.innerWidth > 768 && !('ontouchstart' in window)) {
    createCursor();
}

// 스크롤 진행률 표시
const createScrollProgress = () => {
    const progress = document.createElement('div');
    progress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--green);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progress);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progress.style.width = scrolled + '%';
    });
};

createScrollProgress();

// 링크 호버 효과 강화
const enhanceLinks = () => {
    const allLinks = document.querySelectorAll('a');
    
    allLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.25s cubic-bezier(0.645,0.045,0.355,1)';
        });
    });
};

enhanceLinks();

// 버튼 클릭 효과
const buttons = document.querySelectorAll('.hero-btn, .contact-btn, .resume-btn');
buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            position: absolute;
            border-radius: 50%;
            background: rgba(100, 255, 218, 0.3);
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// 리플 애니메이션 CSS 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 로그
console.log('%c Portfolio Website Loaded Successfully! ', 'background: #64ffda; color: #0a192f; padding: 10px; font-size: 14px; font-weight: bold;');
console.log('%c Inspired by Brittany Chiang ', 'background: #0a192f; color: #64ffda; padding: 5px; font-size: 12px;');
