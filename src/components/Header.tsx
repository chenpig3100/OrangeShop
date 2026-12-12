import { useState } from 'react'
import type { AppContext, Page } from '../types'

interface Props {
  ctx: AppContext
  currentPage: Page
}

export default function Header({ ctx, currentPage }: Props) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const navLink = (page: Page, label: string, badge?: boolean) => {
    const active = currentPage === page
    return (
      <button
        onClick={() => ctx.navigate(page)}
        className={`relative px-1 py-1 text-sm font-medium transition-colors duration-150 ${
          active ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'
        }`}
      >
        {label}
        {badge && (
          <span className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            1
          </span>
        )}
        {active && (
          <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-orange-500" />
        )}
      </button>
    )
  }

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-8">
        {/* Logo */}
        <button
          onClick={() => ctx.navigate('home')}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-sm">
            {/* Orange fruit icon */}
            <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* leaf */}
              <path d="M16 5 C16 5 18 2 21 3 C21 3 19 6 16 5Z" fill="#4ade80" />
              {/* stem */}
              <line x1="16" y1="5" x2="16" y2="8" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
              {/* orange body */}
              <circle cx="16" cy="18" r="10" fill="#fb923c" />
              {/* shine highlight */}
              <ellipse cx="12.5" cy="13.5" rx="2.5" ry="1.5" fill="white" fillOpacity="0.35" transform="rotate(-20 12.5 13.5)" />
              {/* segment lines */}
              <path d="M16 8.5 Q16 18 16 27.5" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
              <path d="M7.5 13 Q16 18 24.5 13" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
              <path d="M6.5 21 Q16 18 25.5 21" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold text-gray-900 tracking-tight">橘子小舖</span>
            <span className="text-[10px] text-orange-400 font-medium tracking-wider">ORANGE SHOP</span>
          </div>
        </button>

        {/* Nav */}
        <nav className="flex items-center gap-7">
          {navLink('home', '首頁')}
          {navLink('brands', '日本品牌')}
          {navLink('recommendations', '好評分享')}
          {navLink('featured', '熱門推薦')}
          {navLink(
            ctx.isLoggedIn ? 'warehouse' : 'login',
            '我的倉庫',
            ctx.isLoggedIn && ctx.hasUnpaidOrders
          )}
        </nav>

        {/* Auth area */}
        <div className="flex items-center gap-3">
          {ctx.isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm font-medium text-orange-700 transition-colors hover:bg-orange-100"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-[11px] font-bold text-white">
                  王
                </div>
                <span>王小明</span>
                {ctx.hasUnpaidOrders && (
                  <span className="flex h-2 w-2 rounded-full bg-red-500" />
                )}
                <svg className="h-3.5 w-3.5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-10 z-50 w-44 rounded-xl border border-gray-100 bg-white shadow-lg">
                  {ctx.hasUnpaidOrders && (
                    <div className="mx-2 mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 font-medium">
                      ⚠ 有訂單待付款
                    </div>
                  )}
                  <div className="py-1">
                    {[
                      { label: '我的帳號', page: 'account' as Page },
                      { label: '問題回報', page: 'problemReport' as Page },
                    ].map((item) => (
                      <button
                        key={item.page}
                        onClick={() => { ctx.navigate(item.page); setUserMenuOpen(false) }}
                        className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                      >
                        {item.label}
                      </button>
                    ))}
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={() => { ctx.logout(); setUserMenuOpen(false) }}
                      className="block w-full px-4 py-2 text-left text-sm text-gray-500 hover:bg-gray-50"
                    >
                      登出
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => ctx.navigate('login')}
                className="rounded-lg px-4 py-2 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
              >
                登入
              </button>
              <button
                onClick={() => ctx.navigate('register')}
                className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
              >
                免費註冊
              </button>
            </>
          )}
        </div>
      </div>

      {/* Overlay to close menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </header>
  )
}
