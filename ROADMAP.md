# 연구자 웹 이력서 개발 로드맵

## 📋 프로젝트 개요

고등학교 인공지능화학탐구 연구 프로젝트를 소개하는 개인 연구자 웹 이력서를 구축합니다.
- **기술 스택**: HTML, CSS, JavaScript, Tailwind CSS (CDN)
- **배포**: GitHub Pages 또는 로컬
- **특징**: 반응형 설계, 부드러운 스크롤 애니메이션, 모바일 최적화

---

## 📁 프로젝트 구조

```
profile/
├── index.html           # 메인 페이지 (모든 콘텐츠 포함)
├── style.css            # 커스텀 스타일 (Tailwind 보완용)
├── script.js            # 인터랙션 (스크롤 애니메이션, 네비게이션)
├── assets/
│   ├── profile.jpg      # 프로필 사진 (선택사항)
│   └── icons/           # 소셜 미디어 아이콘 (선택사항)
├── ROADMAP.md           # 이 파일
└── README.md            # 프로젝트 설명 (선택사항)
```

---

## 🎯 주요 섹션

### 1️⃣ **Hero / 상단 소개**
- 프로필 사진 (또는 아바타)
- 이름 / 학교 / 학년
- 한 줄 소개 (예: "AI 기술로 화학 연구를 탐구하는 고등학생")
- CTA 버튼 (예: "프로젝트 보기", "연락하기")

### 2️⃣ **About Me / 자기소개**
- 관심사 및 연구 동기 (2~3문장)
- 현재 활동 중인 프로젝트 요약
- 개인적 목표

### 3️⃣ **Research Project / 연구 프로젝트**
- 프로젝트 제목: "인공지능화학탐구"
- 연구 목표 및 내용
- 사용 기술 (AI 모델, 프로그래밍 언어)
- 주요 성과 또는 발견사항
- (선택사항) 이미지, 그래프, 연구 결과

### 4️⃣ **Skills / 기술**
- 프로그래밍 언어 (Python, JavaScript 등)
- 사용 라이브러리/프레임워크 (TensorFlow, PyTorch, React 등)
- 도구 및 플랫폼 (Jupyter, Git, Google Colab 등)
- 추가 역량 (데이터 분석, 머신러닝 등)

### 5️⃣ **Activities / 학술 활동**
- 학교 발표 / 전시회 참여
- 수상 경력
- 논문 또는 보고서 발표
- 외부 프로그램 참여 (예: 과학 경시대회)

### 6️⃣ **Contact / 연락처**
- 이메일 주소
- GitHub 링크
- 소셜 미디어 (선택사항)
- 간단한 메시지 폼 (선택사항)

---

## 🛠️ 개발 단계

### Phase 1: 환경 세팅 (15분)
- [ ] `index.html` 기본 구조 생성
  - HTML5 DOCTYPE 및 메타 태그 추가
  - Tailwind CSS CDN 링크 추가: `https://cdn.tailwindcss.com`
  - 기본 네비게이션 바 (헤더) 생성
  
- [ ] `style.css` 생성
  - Tailwind로 커버되지 않는 커스텀 스타일 작성
  - 폰트 설정 (Google Fonts 선택사항)
  - 색상 변수 또는 테마 정의
  
- [ ] `script.js` 생성
  - 모듈 구조 설정

### Phase 2: HTML 구조 작성 (30분)
- [ ] 각 섹션별 HTML 요소 작성
  - 시맨틱 HTML 사용 (`<header>`, `<section>`, `<nav>`, `<footer>`)
  - 아이디와 클래스명으로 JavaScript 훅 설정
  - 임시 더미 텍스트 사용 (나중에 실제 내용으로 교체)

- [ ] 네비게이션 바 완성
  - 로고 / 사이트 제목
  - 메뉴 링크 (각 섹션으로 스크롤)
  - 모바일 햄버거 메뉴 버튼

### Phase 3: Tailwind CSS 스타일링 (45분)
- [ ] Hero 섹션 스타일
  - 배경색, 텍스트 정렬, 패딩
  - 버튼 스타일 (호버 효과)
  - 반응형 텍스트 크기

- [ ] 각 섹션별 카드 레이아웃
  - Flexbox / Grid로 배치
  - 간격 및 padding 설정
  - 그림자, 테두리, 모서리 둥글기

- [ ] 색상 및 타이포그래피
  - Tailwind 기본 색상 활용
  - 헤딩과 본문 폰트 크기 계층화

- [ ] 반응형 처리
  - `sm:`, `md:`, `lg:` 반응형 클래스 사용
  - 모바일-우선 설계 (기본 모바일, 큰 화면에서 확장)

### Phase 4: JavaScript 인터랙션 (30분)
- [ ] 부드러운 스크롤 네비게이션
  - 메뉴 클릭 시 해당 섹션으로 스크롤
  - `smooth behavior` 또는 `scrollIntoView()` 활용

- [ ] 스크롤 기반 애니메이션
  - IntersectionObserver API로 섹션 진입 시 페이드인 효과
  - 각 섹션이 화면에 들어올 때 애니메이션 추가

- [ ] 모바일 메뉴 토글
  - 햄버거 메뉴 클릭 시 메뉴 열기/닫기
  - 메뉴 아이템 클릭 시 자동으로 메뉴 닫기
  - 스크린 크기 변경 시 메뉴 상태 초기화

- [ ] (선택사항) 스크롤 시 헤더 고정
  - 스크롤 위치에 따라 헤더 스타일 변경

### Phase 5: 콘텐츠 작성 (30분)
- [ ] 실제 내용으로 더미 텍스트 교체
  - 개인정보 입력 (이름, 학교, 이메일)
  - 자기소개 문장 작성
  - 연구 프로젝트 상세 내용
  - 기술 목록 정리
  - 활동 및 수상 내역 추가

### Phase 6: 마무리 및 최적화 (30분)
- [ ] 브라우저 호환성 확인
  - Chrome, Firefox, Safari, Edge에서 테스트
  
- [ ] 성능 최적화
  - 불필요한 JavaScript 제거
  - 이미지 최적화 (파일 크기 줄이기)
  - CSS 최소화 (선택사항)

- [ ] 접근성 개선
  - `alt` 텍스트 추가 (이미지)
  - 색상 대비 확인
  - 키보드 네비게이션 테스트

- [ ] SEO 기본 설정
  - 메타 설명 추가
  - 제목(title) 태그 설정
  - Open Graph 태그 (소셜 공유 시)

### Phase 7: 배포 (15분)
- [ ] GitHub Pages 배포 (선택사항)
  - 저장소 생성 및 파일 업로드
  - GitHub Pages 설정
  - 커스텀 도메인 설정 (선택사항)

- [ ] 또는 로컬 테스트
  - Live Server 확장 프로그램으로 로컬 서버 실행
  - 모든 기능 최종 확인

---

## 📝 구현 팁

### HTML 작성 시
```html
<!-- 명확한 ID로 JavaScript 선택자 설정 -->
<section id="research">...</section>

<!-- Tailwind 클래스로 초기 스타일링 -->
<div class="bg-blue-50 p-8 rounded-lg">...</div>
```

### CSS 커스텀 스타일
```css
/* Tailwind로 커버되지 않는 애니메이션 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}
```

### JavaScript 인터랙션
```javascript
// IntersectionObserver로 스크롤 애니메이션
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
    }
  });
});

document.querySelectorAll('section').forEach(el => observer.observe(el));
```

---

## 🎨 디자인 가이드

- **색상 팔레트**: Tailwind 기본 색상 활용 (파란색, 회색, 강조색)
- **레이아웃**: 최대 너비 1200px, 좌우 여백 자동 정렬
- **폰트**: 시스템 폰트 또는 Google Fonts (예: Inter, Poppins)
- **간격**: 일관된 padding/margin (8px 배수: 8, 16, 24, 32 등)
- **효과**: 과도하지 않은 부드러운 호버 효과, 섬세한 섀도우

---

## ✅ 완료 체크리스트

- [ ] 모든 섹션이 반응형으로 작동
- [ ] 데스크톱(1920px), 태블릿(768px), 모바일(375px)에서 테스트 완료
- [ ] 모든 링크 및 네비게이션이 정상 작동
- [ ] 스크롤 애니메이션이 부드럽고 성능 저하 없음
- [ ] 이미지가 있는 경우 로딩 완료
- [ ] 브라우저 콘솔에 에러 메시지 없음
- [ ] 접근성 기본 사항 충족 (alt 텍스트, 색상 대비)

---

## 📚 참고 자료

- **Tailwind CSS 문서**: https://tailwindcss.com/docs
- **MDN Web Docs** (HTML/CSS/JavaScript): https://developer.mozilla.org/
- **IntersectionObserver API**: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- **GitHub Pages 배포**: https://pages.github.com/

---

## 🚀 다음 단계

1. Phase 1부터 차례대로 진행하며 각 단계 완료 후 브라우저에서 확인
2. 각 섹션별로 커밋하여 진행 상황 추적
3. 최종 검토 후 배포 (GitHub Pages 또는 로컬 호스팅)

**예상 소요 시간**: 3~4시간 (콘텐츠 작성 포함)
