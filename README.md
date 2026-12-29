# @jangexpedition/ui

개인적으로 만드는 여러 프로젝트에서 함께 쓰는 디자인 시스템. 지금은 토큰(색, 간격, 글자)과 `Button`이 있다. 쓰는 법은 문서 사이트(`site/`)에 있다.

```css
@import '@jangexpedition/ui/tokens.css';
@import '@jangexpedition/ui/styles.css';
@import '@jangexpedition/ui/tailwind.css'; /* Tailwind v4를 쓸 때만 */
```

```tsx
import { Button } from '@jangexpedition/ui'

<Button>저장</Button>
<Button variant="secondary">취소</Button>
<Button variant="danger" appearance="outline" size="sm">이력서 삭제</Button>
```

다크 모드는 `.dark` 클래스나 `data-theme="dark"`로 켠다. 설계 결정은 `docs/adr/`에 있다.

## 개발

```bash
pnpm install
pnpm dev     # 문서 사이트를 띄운다. 컴포넌트를 고치면 다시 실행한다
pnpm build   # 패키지와 문서 사이트를 빌드한다
```

| 폴더 | 내용 |
| --- | --- |
| `packages/ui` | npm에 올리는 패키지 |
| `site` | Docusaurus 문서 사이트 |
| `docs/adr` | 설계 결정 기록 |
