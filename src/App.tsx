import { useState } from 'react'
import type { Page, AppContext } from './types'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BrandsPage from './pages/BrandsPage'
import FeaturedPage from './pages/FeaturedPage'
import RecommendationsPage from './pages/RecommendationsPage'
import AuthPages from './pages/AuthPages'
import AccountPage from './pages/AccountPage'
import WarehousePage from './pages/WarehousePage'
import OrderDetailPage from './pages/OrderDetailPage'
import ProblemReportPage from './pages/ProblemReportPage'

const NO_FOOTER_PAGES: Page[] = ['login', 'register', 'emailVerified', 'warehousePending']

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState('FWD-2024-001')

  const navigate = (p: Page) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const ctx: AppContext = {
    navigate,
    isLoggedIn,
    login: () => setIsLoggedIn(true),
    logout: () => { setIsLoggedIn(false); navigate('home') },
    hasUnpaidOrders: isLoggedIn,
    selectedOrderId,
    setSelectedOrderId,
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage ctx={ctx} />
      case 'brands': return <BrandsPage ctx={ctx} />
      case 'featured': return <FeaturedPage ctx={ctx} />
      case 'recommendations': return <RecommendationsPage ctx={ctx} />
      case 'login': return <AuthPages type="login" ctx={ctx} />
      case 'register': return <AuthPages type="register" ctx={ctx} />
      case 'emailVerified': return <AuthPages type="emailVerified" ctx={ctx} />
      case 'warehousePending': return <AuthPages type="warehousePending" ctx={ctx} />
      case 'account': return <AccountPage ctx={ctx} />
      case 'warehouse': return <WarehousePage ctx={ctx} />
      case 'restrictedWarehouse': return <WarehousePage ctx={ctx} restricted />
      case 'orderDetail': return <OrderDetailPage ctx={ctx} />
      case 'problemReport': return <ProblemReportPage ctx={ctx} />
      default: return <HomePage ctx={ctx} />
    }
  }

  const showFooter = !NO_FOOTER_PAGES.includes(page)

  return (
    <div className="min-h-full bg-[#FFF8F5]" style={{ fontFamily: "'Noto Sans TC', 'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <Header ctx={ctx} currentPage={page} />
      <main>{renderPage()}</main>
      {showFooter && <Footer ctx={ctx} />}
    </div>
  )
}
