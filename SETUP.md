# 프로젝트 셋업 및 실행 가이드

엄기찬의 웹 이력서 프로젝트를 로컬에서 실행하고 배포하는 방법을 설명합니다.

---

## 📋 프로젝트 파일 구조

```
profile/
├── index.html           # 메인 페이지 (전체 콘텐츠)
├── style.css            # 커스텀 스타일 및 애니메이션
├── script.js            # JavaScript 인터랙션
├── .gitignore           # Git 무시 파일
├── README.md            # 프로젝트 개요
├── ROADMAP.md           # 개발 로드맵
├── DEPLOYMENT.md        # 배포 가이드
├── SETUP.md             # 이 파일
└── assets/              # (선택사항) 이미지 등 리소스
```

---

## 🎯 빠른 시작

### **1단계: 로컬에서 테스트**

#### PowerShell 사용
```powershell
cd "C:\Users\이승재-PC\Desktop\2학년\1학기\인공지능화학탐구\profile"
python -m http.server 8000
```

#### 브라우저에서 열기
```
http://localhost:8000
```

### **2단계: 배포**

DEPLOYMENT.md 참조하여 GitHub Pages 또는 Vercel 배포

---

## 🔧 시스템 요구사항

### **최소 요구사항**
- 웹 브라우저 (Chrome, Firefox, Safari, Edge)
- 텍스트 에디터 (VS Code, Notepad++ 등)

### **배포에 필요한 것**
- GitHub 계정 (GitHub Pages)
- 또는 Vercel 계정 (Vercel 배포)

### **선택사항**
- Python 3.x (로컬 서버 실행)
- Node.js (http-server 사용)

---

## 💻 개발 환경 설정

### **VS Code 추천 확장프로그램**

1. **Live Server** (Ritwick Dey)
   - 실시간 파일 변경 감지 및 자동 새로고침
   - index.html 우클릭 → "Open with Live Server"

2. **Prettier - Code Formatter**
   - 코드 자동 포맷팅

3. **Thunder Client** 또는 **REST Client**
   - API 테스트 (나중에 백엔드 추가 시)

### **설치 방법**

VS Code 좌측 Extensions 아이콘 → 검색 → 설치

---

## 🚀 로컬 서버 실행 방법

### **방법 1: Python (권장)**

1. Python 설치 확인:
```powershell
python --version
```

2. 서버 시작:
```powershell
cd "C:\Users\이승재-PC\Desktop\2학년\1학기\인공지능화학탐구\profile"
python -m http.server 8000
```

3. 브라우저에서 열기:
```
http://localhost:8000
```

4. 서버 종료: Ctrl+C

### **방법 2: VS Code Live Server**

1. VS Code에서 index.html 열기
2. 파일 우클릭 → "Open with Live Server"
3. 자동으로 브라우저 열림

---

## 📝 파일 수정 및 테스트

### **콘텐츠 수정**

1. index.html 열기
2. 텍스트 수정
3. 저장 (Ctrl+S)
4. 브라우저 새로고침 (F5)

### **스타일 수정**

1. style.css 열기
2. 스타일 수정 또는 추가
3. 저장
4. 브라우저 새로고침

### **기능 추가**

1. script.js 열기
2. JavaScript 코드 추가
3. 저장
4. 브라우저 콘솔 확인 (F12)

---

## 🔍 디버깅

### **브라우저 개발자 도구 열기**

- Windows/Linux: F12 또는 Ctrl+Shift+I
- Mac: Cmd+Option+I

### **확인할 사항**

1. **Elements 탭**: HTML 구조 확인
2. **Console 탭**: 에러 메시지 확인
3. **Network 탭**: 파일 로딩 확인
4. **Application 탭**: 로컬 스토리지 등 확인

### **일반적인 에러**

| 에러 | 원인 | 해결 |
|------|------|------|
| 404 Not Found | 파일을 못 찾음 | 파일 경로 확인 |
| CORS 에러 | 다른 도메인 요청 | 로컬 서버 또는 Vercel에서 실행 |
| 스타일 미적용 | CSS 로드 실패 | 파일 경로, 캐시 삭제 |

---

## 📱 반응형 테스트

### **개발자 도구에서 확인**

1. F12로 개발자 도구 열기
2. Ctrl+Shift+M (반응형 디자인 모드)
3. 화면 크기 변경하며 확인

### **테스트 해야 할 화면 크기**

- **모바일**: 375px × 667px (iPhone)
- **태블릿**: 768px × 1024px (iPad)
- **데스크톱**: 1920px × 1080px (일반 모니터)

### **확인 항목**

- [ ] 텍스트 가독성
- [ ] 버튼 클릭 가능 (터치 패드에서도)
- [ ] 이미지 레이아웃
- [ ] 네비게이션 메뉴

---

## 🔐 보안 체크리스트

- [ ] 민감한 정보(API 키, 비밀번호)는 없음
- [ ] 외부 CDN은 신뢰할 수 있는 출처 (Tailwind, Google Fonts)
- [ ] 이메일 주소는 mailto 링크로만 표시
- [ ] HTTPS로 배포 (GitHub Pages, Vercel 기본 제공)

---

## ⚡ 성능 최적화 팁

### **현재 최적화 상황**
- ✅ CDN 사용 (Tailwind CSS)
- ✅ 바닐라 JS (프레임워크 오버헤드 없음)
- ✅ 불필요한 이미지 없음 (이모지 사용)

### **추가 최적화 (선택사항)**

1. **CSS 최소화**:
   - Tailwind JIT 모드 설정
   - 사용하지 않는 클래스 제거

2. **JavaScript 최소화**:
   - 사용하지 않는 코드 제거
   - 모듈화

3. **이미지 최적화** (이미지 추가 시):
   - WebP 형식 사용
   - 적절한 크기로 리사이징

---

## 📚 학습 리소스

### **HTML/CSS/JavaScript**
- [MDN Web Docs](https://developer.mozilla.org/)
- [w3schools.com](https://www.w3schools.com/)

### **Tailwind CSS**
- [공식 문서](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)

### **Git/GitHub**
- [GitHub 공식 가이드](https://docs.github.com/)
- [Git 한국어 문서](https://git-scm.com/book/ko/v2)

### **배포**
- [GitHub Pages 가이드](https://pages.github.com/)
- [Vercel 문서](https://vercel.com/docs)

---

## 🆘 자주 묻는 질문 (FAQ)

**Q: 로컬 서버가 시작되지 않습니다.**
- Python이 설치되었는지 확인하세요
- 다른 프로그램이 8000 포트를 사용 중인지 확인하세요
- 포트 번호 변경: `python -m http.server 8080`

**Q: 배포 후 변경사항이 반영되지 않습니다.**
- 캐시 삭제 (Ctrl+Shift+Delete)
- 3-5분 기다린 후 다시 확인
- GitHub 저장소에 정말 푸시되었는지 확인

**Q: 모바일에서 글씨가 너무 작습니다.**
- 기기 설정에서 글씨 크기 조정
- index.html의 font-size 수정 가능

**Q: 이메일 링크가 작동하지 않습니다.**
- 기기에 이메일 클라이언트가 설정되어 있는지 확인
- 형식: `mailto:이메일주소`

---

## 🎓 다음 단계

### **단기 (1주일)**
1. 로컬에서 완벽히 테스트
2. GitHub Pages 또는 Vercel 배포
3. 친구/가족과 공유

### **중기 (1개월)**
1. 추가 프로젝트 추가
2. 블로그 섹션 추가 (선택사항)
3. 스킬 추가

### **장기 (진로)**
1. 포트폴리오 확장
2. 대학 지원 자료로 활용
3. 전문 포트폴리오로 발전

---

## 📞 지원

문제가 있으면:
1. README.md 또는 DEPLOYMENT.md 재확인
2. 브라우저 콘솔 에러 메시지 확인 (F12)
3. GitHub Issues 또는 메일로 문의

---

**시작 날짜**: 2026년 5월 12일
**마지막 수정**: 2026년 5월 12일

행운을 빕니다! 🎉
