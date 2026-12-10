import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './Button.css'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'mango' | 'on-sea' | 'quiet'
export type ButtonSize = 'lg' | 'md' | 'sm'

type CommonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  className?: string
  children: ReactNode
}

type AsLink = CommonProps & { to: string } & Omit<ComponentProps<typeof Link>, 'to' | 'className' | 'children'>
type AsButton = CommonProps & { to?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>

function classes({ variant = 'primary', size = 'lg', block, className }: CommonProps) {
  return ['btn', `btn--${variant}`, `btn--${size}`, block && 'btn--block', className].filter(Boolean).join(' ')
}

/** Tawid button. Renders a router link when `to` is set, otherwise a <button>. */
export function Button(props: AsLink | AsButton) {
  if (props.to !== undefined) {
    const { variant, size, block, className, children, ...rest } = props
    return (
      <Link className={classes({ variant, size, block, className, children })} {...rest}>
        {children}
      </Link>
    )
  }
  const { variant, size, block, className, children, type = 'button', ...rest } = props
  return (
    <button type={type} className={classes({ variant, size, block, className, children })} {...rest}>
      {children}
    </button>
  )
}
