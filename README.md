# @jangexpedition/ui

개인적으로 만드는 여러 프로젝트에서 함께 쓰는 디자인 시스템. 지금은 토큰(색, 간격, 글자)과 `Button`이 있고 npm에는 아직 올리지 않았다.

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
