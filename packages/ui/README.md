# @jangexpedition/ui

개인적으로 만드는 여러 프로젝트에서 함께 쓰는 React 디자인 시스템. 0.x 동안에는 이름과 모양이 바뀔 수 있다.

```bash
pnpm add @jangexpedition/ui
```

CSS를 한 번 가져온다.

```css
@import 'tailwindcss'; /* Tailwind v4를 쓸 때만. 맨 앞에 둔다 */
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

링크를 버튼 모양으로 그릴 때는 `buttonClass`로 클래스 이름을 받아 입힌다.

```tsx
import { buttonClass } from '@jangexpedition/ui'

<a href="/" className={buttonClass({ size: 'lg' })}>홈으로</a>
```

- React 19가 필요하다
- 다크 모드는 `.dark` 클래스나 `data-theme="dark"`로 켠다
