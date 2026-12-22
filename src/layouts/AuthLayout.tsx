import type { ReactNode } from 'react'
import Logo from '../components/ui/Logo'
import KeralaScene from '../components/landing/KeralaScene'

type AuthLayoutProps = {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <KeralaScene />
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-5 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-3xl border-b-4 border-kasavu-500 bg-white/95 p-6 shadow-2xl backdrop-blur sm:p-8">
          <h1 className="text-3xl font-extrabold text-backwater-900">{title}</h1>
          <p className="mt-1 mb-6 font-semibold text-ink/70">{subtitle}</p>
          {children}
        </div>
        {footer && <div className="mt-5 text-center font-bold text-backwater-900">{footer}</div>}
      </div>
    </div>
  )
}