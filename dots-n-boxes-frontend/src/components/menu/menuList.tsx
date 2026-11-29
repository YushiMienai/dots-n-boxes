import {Fragment} from 'react'
import {MenuItemsProps, RenderButton, RenderLink} from '@types'

interface MenuListProps {
  menuItems: MenuItemsProps[]
  renderLink: RenderLink
  renderButton: RenderButton
}

export const MenuList = ({menuItems, renderLink, renderButton}: MenuListProps) =>
  <>
    {menuItems.map((item) => {
      const key = item.to ?? item.title
      if (item.to) {
        return <Fragment key={key}>{renderLink(item.to, item.title, item.svgPath)}</Fragment>
      }
      if (item.onClick) {
        return <Fragment key={key}>{renderButton(item.onClick, item.className || '', item.title, item.svgPath)}</Fragment>
      }
      return null
    })}
  </>
