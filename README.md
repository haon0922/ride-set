# RIDE:SET · GitHub Pages

수정된 RIDESET(1).pdf의 원본 레이아웃과 내용, 스크롤 인터랙션을 포함한 독립형 정적 웹사이트입니다.
설치·빌드·API 키·ChatGPT 로그인 없이 GitHub Pages에서 실행됩니다.

## 가장 쉬운 업로드 방법

1. ZIP을 압축 해제합니다.
2. GitHub에서 새 저장소를 만듭니다. 예: `ride-set`.
3. 저장소의 **Add file → Upload files**를 선택합니다.
4. 압축을 푼 `ride-set` 폴더 **안의 파일과 assets 폴더**를 올립니다.
   저장소 첫 화면에 `index.html`, `style.css`, `app.js`, `assets`가 바로 보여야 합니다.
   ZIP 자체나 ride-set 상위 폴더를 통째로 넣지 마세요.
5. **Commit changes**로 저장합니다.
6. **Settings → Pages → Build and deployment**에서 다음을 선택합니다.
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
   - **Save**
7. 배포가 완료되면 Pages 설정에 표시되는 링크를 엽니다.

GitHub 공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

기존 저장소를 사용한다면, 기존 파일을 지우기 전에 백업한 뒤 위 파일을 같은 위치에 덮어쓰세요.
이 사이트의 이미지와 스크립트 경로는 모두 상대 경로라 저장소 이름이 달라도 사용할 수 있습니다.

## 로컬에서 미리 보기

`index.html`을 브라우저로 열면 됩니다. 모션 설정 저장은 브라우저의 로컬 파일 정책에 따라 다를 수 있습니다.
VS Code의 Live Server를 쓰거나 다음 명령으로 로컬 서버를 실행해도 됩니다.

```sh
python3 -m http.server 8000
```

그런 다음 http://localhost:8000 을 엽니다.

## 포함 기능

- PDF 원본의 순서, 문구, 이미지와 여백 유지
- 스크롤 구간별 타이틀·그래프·화면 등장 효과 및 재진입 재생
- 화면 확대와 이전/다음 화면 탐색
- 목차, 전체 확대와 맨 위로 이동
- 모션 켜기/끄기 및 움직임 줄이기 접근성 설정 지원

## 최적화한 부분

- 사용하지 않는 사진 제거
- 본문 이미지는 WebP로 분할하고 첫 이미지 외에는 지연 로딩
- 1200px / 2400px 이미지 중 화면 크기·해상도에 맞는 파일 선택
- 이미지 표시 크기를 미리 지정해 로딩 중 레이아웃 이동 방지
- 전체 화면 확대 시 높은 해상도를 선택하도록 대응
- 스크롤 진행률은 requestAnimationFrame과 transform으로 갱신
- 스크롤마다 문서 높이를 다시 계산하지 않고 크기 변경 시만 갱신
- 큰 영역의 애니메이션 블러를 제거하고 opacity / transform 위주로 처리
- 애니메이션이 끝나면 임시 레이어 최적화 힌트 해제
- 외부 폰트·JS 라이브러리·CDN·서버 기능 의존 없음

이미지 중심 원본의 가독성을 위해 큰 화면용 이미지는 유지했습니다.
기기·브라우저·네트워크에 따라 실제 속도는 달라집니다.
성능 점수나 모든 기기에서의 무지연을 보장하는 측정 결과는 아닙니다.

## 파일 설명

- `index.html`: 본문과 원본 이미지 배치
- `style.css`: 스타일과 모션
- `app.js`: 스크롤·목차·확대 기능
- `assets/original/`: 원본 디자인의 분할 이미지와 작은 화면용 이미지
- `assets/img-*.webp`: 확대 보기용 차량 화면
- `.nojekyll`: 정적 파일을 그대로 배포하는 설정(숨김 파일)

ZIP에는 API 키, 계정 정보, Git 자격 증명과 기존 호스팅 설정이 포함되지 않습니다.
