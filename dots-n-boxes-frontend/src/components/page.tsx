import {ReactNode} from 'react'
import clsx from 'clsx'
import {CityBackground} from './svg/cityBackground.tsx'

interface PageProps {
  title: string
  subtitle: string
  children: ReactNode
  className?: string
  label?: string
  rightPart?: ReactNode
  noSection?: boolean
}

export const Page = ({title, subtitle, className, label, children, rightPart, noSection = false}: PageProps) => {
  const classes = clsx('page-card', className)

  const header = rightPart ?
    <header className='page-header'>
      <div className='page-header-content'>
        <h1 className='page-title'>Игровые комнаты</h1>
        <p className='page-subtitle'>Присоединяйтесь к игре или создайте свою</p>
      </div>
      {rightPart}
    </header>
    :
    <header className='page-header'>
      <h1 className='page-title'>{title}</h1>
      <p className='page-subtitle'>{subtitle}</p>
    </header>

  const body = noSection ? children :
    <section className={classes} aria-label={label}>
      {children}
    </section>

  return (
    <div className='page'>
      <CityBackground />
      <div className='page-container'>
        {header}
        {body}
      </div>
    </div>
  )
}
