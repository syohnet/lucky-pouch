# 복주머니

낯선 이가 건네는 새해 인사, 복주머니를 열어 보세요.

![복주머니 메인 화면](docs/images/dot-home.png)

덕담을 적어 복주머니에 넣으면, 다른 누군가가 복주머니를 열어 그중 하나를 랜덤으로 받아 보는 연말연시 웹사이트.

- `/` 복주머니 열기
- `/write.html` 덕담 쪽지 쓰기

## 구성

| 경로 | 내용 |
|---|---|
| `public/` | 화면 (HTML, CSS, JS) |
| `netlify/functions/wish.mjs` | 덕담 저장, 랜덤으로 하나 꺼내기 |
| `netlify.toml` | Netlify 배포 설정 |

덕담은 Netlify Blobs에 저장. 페이지에는 덕담이 들어 있지 않고, 복주머니를 열 때마다 서버가 하나만 골라서 전달.

## 내 컴퓨터에서 실행

```bash
npm install
npx netlify-cli dev
```

`http://localhost:8888`에서 확인. 내 컴퓨터에서 적은 덕담은 내 컴퓨터에만 저장.

## 배포

Netlify에서 이 저장소를 연결하면 끝. 빌드 설정은 `netlify.toml`에 포함.

## 만든 과정

Claude Code와 대화만으로 만든 과정 정리: [바이브코딩 과정](docs/바이브코딩-과정.md)
