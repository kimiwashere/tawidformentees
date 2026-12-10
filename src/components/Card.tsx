import type { ElementType, ReactNode, ComponentPropsWithoutRef } from 'react'
import './Card.css'

type CardProps<T extends ElementType> = {
  as?: T
  padding?: number
  gap?: number
  radius?: 'md' | 'lg'
  children: ReactNode
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'children' | 'className'>

/** Raised white card with a hairline border. Pass `as={Link}` for tappable cards. */
export function Card<T extends ElementType = 'div'>({ as, padding = 16, gap, radius = 'lg', children, className, style, ...rest }: CardProps<T>) {
  const Tag = as ?? 'div'
  return (
    <Tag className={['card', `card--${radius}`, className].filter(Boolean).join(' ')} style={{ padding, gap, ...style }} {...rest}>
      {children}
    </Tag>
  )
}
