# 배포 가이드

엄기찬의 웹 이력서를 배포하는 방법을 안내합니다.

---

## 🌐 GitHub Pages 배포 (권장)

GitHub Pages는 **무료**로 제공되며, 별도의 서버 비용이 없습니다.

### 단계별 가이드

#### 1. GitHub 계정 생성 (이미 있으면 생략)
- [github.com](https://github.com) 방문
- "Sign up" 클릭
- 이메일, 아이디, 비밀번호 입력

#### 2. 새 저장소 생성
1. GitHub 로그인 후 우상단 "+" 아이콘 → "New repository"
2. Repository name: `profile` (또는 원하는 이름)
3. Description: "엄기찬 - AI 화학탐구 연구자 이력서"
4. Public 선택 (GitHub Pages는 public 저장소만 가능)
5. "Create repository" 클릭

#### 3. PowerShell에서 배포

현재 프로젝트 디렉터리로 이동:
```powershell
cd "C:\Users\이승재-PC\Desktop\2학년\1학기\인공지능화학탐구\profile"
```

Git 초기화:
```powershell
git init
```

파일 추가:
```powershell
git add .
```

첫 커밋:
```powershell
git commit -m "Initial commit: 연구자 웹 이력서"
```

GitHub에 연결 (HTTPS):
```powershell
git remote add origin https://github.com/yourusername/profile.git
```

**주의**: `yourusername`을 자신의 GitHub 아이디로 교체하세요!

메인 브랜치로 변경:
```powershell
git branch -M main
```

업로드:
```powershell
git push -u origin main
```

#### 4. GitHub Pages 활성화

1. GitHub 저장소 페이지 방문
2. Settings 탭 클릭
3. 좌측 메뉴에서 "Pages" 클릭
4. **Source** 섹션:
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
5. "Save" 클릭

#### 5. 배포 확인

1-2분 기다린 후:
- `https://yourusername.github.io/profile` 에서 확인 가능

GitHub Pages 설정 화면에서 배포 URL 확인 가능

---

## 🚀 Vercel 배포

Vercel은 GitHub Pages보다 더 강력한 기능을 제공합니다.

### 단계별 가이드

#### 1. Vercel 가입
1. [vercel.com](https://vercel.com) 방문
2. "Sign Up" → "GitHub로 계속" 선택
3. GitHub 계정 권한 승인

#### 2. 프로젝트 임포트
1. Vercel 대시보드에서 "New Project"
2. "Import Git Repository"
3. GitHub 저장소 선택 (profile)
4. Import 클릭

#### 3. 자동 배포
- 설정 완료 후 자동으로 배포됨
- 배포 URL: `https://profile-yourusername.vercel.app`

#### 4. 커스텀 도메인 (선택사항)
1. 프로젝트 Settings → Domains
2. 자신의 도메인 추가
3. DNS 레코드 설정 (안내 문서 참조)

---

## 🏠 로컬 호스팅

가족이나 친구와 공유하고 싶을 때:

### 방법 1: Python 웹 서버

PowerShell에서:
```powershell
cd "C:\Users\이승재-PC\Desktop\2학년\1학기\인공지능화학탐구\profile"
python -m http.server 8000
```

브라우저에서: `http://localhost:8000`

### 방법 2: Node.js http-server

설치 (첫 번째만):
```powershell
npm install -g http-server
```

실행:
```powershell
cd "C:\Users\이승재-PC\Desktop\2학년\1학기\인공지능화학탐구\profile"
http-server
```

---

## 📋 배포 전 체크리스트

배포하기 전에 다음을 확인하세요:

### ✅ 기능 확인
- [ ] 모든 링크가 정상 작동
- [ ] 모바일에서도 제대로 보임
- [ ] 모든 섹션이 부드럽게 스크롤됨
- [ ] 버튼 클릭 시 동작함
- [ ] 이메일 링크가 열림

### ✅ 콘텐츠 확인
- [ ] 이름이 정확함 (엄기찬)
- [ ] 학교 이름이 정확함 (대전과학고등학교)
- [ ] 연락처 정보가 최신임
- [ ] 오타가 없음

### ✅ 기술 확인
- [ ] 브라우저 콘솔에 에러 없음 (F12)
- [ ] 로딩 속도가 빠름
- [ ] 이미지/리소스가 모두 로드됨

---

## 🔄 이후 업데이트

배포 후 내용을 수정하려면:

### GitHub Pages 업데이트

1. 파일 수정
2. PowerShell에서:
```powershell
git add .
git commit -m "수정 내용 설명"
git push
```

### Vercel 업데이트
- 자동으로 감지하고 재배포됨
- GitHub에 푸시하면 자동 배포

---

## 🐛 배포 후 문제 해결

### 페이지가 표시되지 않음
1. 배포 완료 대기 (3-5분)
2. GitHub/Vercel 대시보드에서 배포 로그 확인
3. 저장소 설정 재확인

### 스타일이 적용되지 않음
1. 캐시 삭제: Ctrl+Shift+Delete
2. 전체 새로고침: Ctrl+Shift+R

### 404 에러
1. 저장소 이름 확인
2. Pages 설정에서 Branch가 "main"인지 확인
3. index.html이 루트 디렉터리에 있는지 확인

---

## 💡 팁

### 커스텀 도메인 연결
1.도메인 구매 (GoDaddy, Namecheap 등)
2. GitHub Pages: 도메인 설정 파일 추가
3. DNS 레코드 업데이트

### Google Search Console 등록
1. [search.google.com](https://search.google.com)
2. 새 속성 추가
3. 사이트맵 제출

### 분석 도구 연결
- Google Analytics 추가 (선택사항)
- 방문자 통계 확인

---

## 📞 추가 도움

- GitHub Docs: https://docs.github.com/pages
- Vercel Docs: https://vercel.com/docs
- MDN Web Docs: https://developer.mozilla.org/

---

**마지막 수정**: 2026년 5월 12일
