import type { ReactNode } from 'react'
import { ChatWidget } from './ChatWidget'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollToTop } from './ScrollToTop'

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-silver">
      <ScrollToTop />
      <Header />
      <main className="pb-16">{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
