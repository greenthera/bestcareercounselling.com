import { Outlet, useLocation } from 'react-router-dom'
import { AnnouncementBar } from './AnnouncementBar'
import { StickyTop } from './StickyTop'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileBottomBar } from './MobileBottomBar'
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton'
import { LocalBusinessSchema } from '@/components/seo/LocalBusinessSchema'
import { WebSiteSchema } from '@/components/seo/WebSiteSchema'

// Event landing pages have their own registration and contact buttons, so the
// Call / WhatsApp / Book bar would only duplicate them and cover the content.
function hasMobileBottomBar(pathname: string) {
  return !pathname.startsWith('/events/')
}

export function Layout() {
  const { pathname } = useLocation()
  const showBottomBar = hasMobileBottomBar(pathname)

  return (
    <div className={`flex min-h-screen flex-col ${showBottomBar ? 'pb-16 md:pb-0' : ''}`}>
      <LocalBusinessSchema />
      <WebSiteSchema />
      <StickyTop>
        <AnnouncementBar />
        <Header />
      </StickyTop>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton aboveBottomBar={showBottomBar} />
      {showBottomBar && <MobileBottomBar />}
    </div>
  )
}
