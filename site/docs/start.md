---
slug: /
title: 시작하기
---

개인적으로 만드는 여러 프로젝트에서 함께 쓰는 React 디자인 시스템입니다. React 19가 필요합니다. 0.x 동안에는 이름과 모양이 바뀔 수 있습니다.

## 설치

```bash
pnpm add @jangexpedition/ui
```

## CSS 가져오기

앱의 전역 CSS에서 한 번만 가져옵니다.

```css
@import '@jangexpedition/ui/tokens.css';
@import '@jangexpedition/ui/styles.css';
```

| 파일 | 내용 |
| --- | --- |
| `tokens.css` | 색, 간격, 글자 크기에 붙인 이름 |
| `styles.css` | 컴포넌트 모양. 빠뜨리면 버튼에 디자인이 없습니다 |
| `tailwind.css` | Tailwind v4에 토큰을 연결합니다. Tailwind를 쓸 때만 가져옵니다 |

### Tailwind v4와 함께 쓰기

`tailwindcss`를 맨 앞에 둡니다.

```css
@import 'tailwindcss';
@import '@jangexpedition/ui/tokens.css';
@import '@jangexpedition/ui/styles.css';
@import '@jangexpedition/ui/tailwind.css';
```

`bg-accent`, `text-muted`처럼 토큰 이름으로 된 클래스를 쓸 수 있습니다.

## 다크 모드

`html`에 `dark` 클래스나 `data-theme="dark"`를 붙이면 모든 색이 함께 바뀝니다.

## 모양을 바꾸고 싶을 때

| 바꾸고 싶은 것 | 방법 |
| --- | --- |
| 놓이는 자리 (폭, 정렬, 바깥 간격) | `className`이나 `style` |
| 뜻이 있는 모양 (삭제, 작은 버튼) | `variant`, `size` 같은 prop |
| 그 밖의 모양 | 되도록 바꾸지 않습니다. 두 곳에서 필요해지면 디자인 시스템에 추가합니다 |
