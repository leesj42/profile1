// ============================================
// 모바일 메뉴 토글
// ============================================
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// 네비게이션 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ============================================
// 스크롤 기반 섹션 애니메이션
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// 모든 fade-in-section 요소 관찰
document.querySelectorAll('.fade-in-section').forEach(el => {
  observer.observe(el);
});

// ============================================
// 네비게이션 바 스크롤 효과
// ============================================
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  // 스크롤 시 네비게이션 바 섀도우 추가
  if (scrollTop > 0) {
    navbar.classList.add('shadow-lg');
  } else {
    navbar.classList.remove('shadow-lg');
  }

  lastScrollTop = scrollTop;
});

// ============================================
// 부드러운 스크롤 (앵커 링크)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');

    // '#' 자체가 아닌 경우만 처리
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const headerHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// ============================================
// 폼 제출 처리
// ============================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // 폼 데이터 가져오기
    const formData = new FormData(contactForm);
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;

    // 이메일 클라이언트로 열기 (mailto 링크)
    const mailtoLink = `mailto:42th53@djshs.djsch.kr?subject=웹이력서 문의&body=${encodeURIComponent(message)}%0A%0A보낸사람: ${encodeURIComponent(email)}`;
    window.location.href = mailtoLink;

    // 또는 콘솔에 출력 (실제 서버 전송 구현 시)
    console.log('Form Data:', { email, message });

    // 폼 초기화
    contactForm.reset();
  });
}

// ============================================
// 활성 네비게이션 링크 표시
// ============================================
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollTop >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('text-blue-600', 'font-semibold');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('text-blue-600', 'font-semibold');
    }
  });
});

// ============================================
// 페이지 로드 완료 시 초기 애니메이션
// ============================================
window.addEventListener('load', () => {
  // 히어로 섹션의 콘텐츠에 애니메이션 추가
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    const heroElements = heroSection.querySelectorAll('div, h1, p, a');
    heroElements.forEach((el, index) => {
      el.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
      el.style.opacity = '0';
    });
  }
});

// ============================================
// 스크롤 진도 바
// ============================================
const createProgressBar = () => {
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #22d3ee, #06b6d4);
    width: 0;
    z-index: 1000;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);
};

const updateProgressBar = () => {
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    progressBar.style.width = scrolled + '%';
  }
};

window.addEventListener('load', createProgressBar);
window.addEventListener('scroll', updateProgressBar);

// ============================================
// 카운트 업 애니메이션 (통계 또는 숫자 표시용)
// ============================================
const animateCountUp = (element, target, duration = 2000) => {
  let current = 0;
  const increment = target / (duration / 16);
  const interval = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(interval);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
};

// ============================================
// 스크롤 톱 버튼
// ============================================
const createScrollTopButton = () => {
  const button = document.createElement('button');
  button.id = 'scroll-top-btn';
  button.innerHTML = '↑ 맨 위로';
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #22d3ee, #06b6d4);
    color: #0f172a;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 24px;
    font-weight: bold;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(34, 211, 238, 0.3);
    transition: all 0.3s ease;
    align-items: center;
    justify-content: center;
  `;

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.display = 'flex';
    } else {
      button.style.display = 'none';
    }
  });

  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.1)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
  });

  document.body.appendChild(button);
};

window.addEventListener('load', createScrollTopButton);

// ============================================
// 디버깅용 콘솔 메시지
// ============================================
console.log('%cAI Chemistry Research Profile', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%c개발자 도구에 오신 것을 환영합니다!', 'color: #666; font-size: 14px;');
