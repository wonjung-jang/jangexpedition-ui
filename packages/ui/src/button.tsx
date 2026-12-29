import type { ComponentProps } from 'react'

export interface ButtonProps extends ComponentProps<'button'> {
  /** 버튼의 뜻. primary: 가장 중요한 행동, secondary: 그 밖의 행동, danger: 되돌리기 어려운 행동 */
  variant?: 'primary' | 'secondary' | 'danger'
  /** solid: 바탕을 채운다. outline: 바탕을 비우고 글자와 테두리에 색을 쓴다 */
  appearance?: 'solid' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  appearance = 'solid',
  size = 'md',
  type = 'button', // HTML 기본값은 submit이라, 폼 안의 "취소"가 폼을 제출한다
  className,
  ...props
}: ButtonProps) {
  const classes = ['ui-button', `ui-button-${variant}`, `ui-button-${appearance}`, `ui-button-${size}`, className]
  return <button type={type} className={classes.filter(Boolean).join(' ')} {...props} />
}
