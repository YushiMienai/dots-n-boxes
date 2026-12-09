import {JSX} from 'react'

export type MenuLinkProps = {
  to: string,
  title: string,
  svgPath: string
}

export type MenuButtonProps = {
  onClick: () => void,
  className: string,
  title: string,
  svgPath: string
}

export type MenuItemsProps = {
  condition?: boolean
  className?: string
  onClick?: () => void
  to?: string
  title: string
  svgPath: string
}

export type RenderLink = (to: string, title: string, svgPath: string) => JSX.Element
export type RenderButton = (onClick: () => void, className: string, title: string, svgPath: string) => JSX.Element
