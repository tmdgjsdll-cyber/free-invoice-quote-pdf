# 무료 견적서·거래명세표 PDF 생성기

브라우저에서 바로 작성하고 A4로 인쇄하거나 PDF로 저장하는 무료 정적 웹 도구입니다. 설치·회원가입·서버 전송이 없으며 모든 계산과 임시저장은 이용자의 브라우저에서만 처리됩니다.

**라이브 주소:** https://tmdgjsdll-cyber.github.io/free-invoice-quote-pdf/

## 주요 기능

- 견적서 ↔ 거래명세표 전환 (같은 입력 내용으로 양식만 변경)
- 공급자·공급받는자 정보, 문서 정보(번호·작성일·유효기간·결제조건·비고)
- 품목 행 추가/삭제, 품명·규격·수량·단가 입력 시 공급가액·세액 자동 계산
- 부가세 포함/별도 토글(10%, 원 단위 반올림), 합계금액 한글 표기
- 도장 이미지 업로드(PNG/JPG/WebP) 또는 회사명으로 텍스트 직인 생성
- A4 인쇄 최적화 CSS(`@media print`), 브라우저 인쇄 창에서 PDF 저장
- localStorage 자동 임시저장 + JSON 내보내기/가져오기 + 예시 데이터
- 작성 가이드(`guide.html`), FAQ 7개, 소개·문의·개인정보처리방침, `sitemap.xml`, `robots.txt`, `ads.txt`

## 파일 구성

- `index.html` — 도구 화면·가이드 요약·FAQ
- `styles.css` — 화면 스타일 + A4 인쇄 스타일
- `app.js` — 계산·미리보기·도장·저장 로직 (100% 클라이언트)
- `guide.html`, `about.html`, `contact.html`, `privacy.html`, `404.html`
- `sitemap.xml`, `robots.txt`, `ads.txt`, `favicon.svg`

## 라이선스

자유롭게 사용·수정할 수 있습니다.
