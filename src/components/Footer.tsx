import type { AppContext } from '../types'

interface Props {
  ctx: AppContext
}

export default function Footer({ ctx }: Props) {
  return (
    <footer className="border-t border-orange-100 bg-white">
      <div className="mx-auto max-w-[1440px] px-8 py-12">
        <div className="grid grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1">
            <button
              onClick={() => ctx.navigate('home')}
              className="mb-4 flex items-center gap-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600">
                <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 5 C16 5 18 2 21 3 C21 3 19 6 16 5Z" fill="#4ade80" />
                  <line x1="16" y1="5" x2="16" y2="8" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="16" cy="18" r="10" fill="#fb923c" />
                  <ellipse cx="12.5" cy="13.5" rx="2.5" ry="1.5" fill="white" fillOpacity="0.35" transform="rotate(-20 12.5 13.5)" />
                  <path d="M16 8.5 Q16 18 16 27.5" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
                  <path d="M7.5 13 Q16 18 24.5 13" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
                  <path d="M6.5 21 Q16 18 25.5 21" stroke="#ea580c" strokeWidth="0.8" strokeOpacity="0.5" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold text-gray-900">橘子小舖</span>
                <span className="text-[10px] text-orange-400 font-medium tracking-wider">ORANGE SHOP</span>
              </div>
            </button>
            <p className="text-sm text-gray-500 leading-relaxed">
              輕鬆購買日本商品，<br />集中安全寄回台灣。
            </p>
            <div className="mt-4 flex gap-3">
              {['FB', 'IG', 'LINE'].map((s) => (
                <div key={s} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-500 transition-colors hover:bg-orange-100 hover:text-orange-500">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-800">平台服務</h4>
            <ul className="space-y-2.5">
              {[
                { label: '首頁', page: 'home' as const },
                { label: '日本品牌', page: 'brands' as const },
                { label: '我的倉庫', page: 'warehouse' as const },
                { label: '帳號管理', page: 'account' as const },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => ctx.navigate(item.page)}
                    className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-800">幫助中心</h4>
            <ul className="space-y-2.5">
              {['關於我們', '使用教學', '客服聯絡', '隱私權政策', '服務條款'].map((label) => (
                <li key={label}>
                  <button className="text-sm text-gray-500 transition-colors hover:text-orange-500">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-800">聯絡我們</h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-gray-500">客服信箱</li>
              <li className="text-sm font-medium text-orange-600">support@orangeshop.tw</li>
              <li className="mt-3 text-sm text-gray-500">服務時間</li>
              <li className="text-sm text-gray-700">週一至週五 10:00–18:00</li>
              <li className="mt-3">
                <button
                  onClick={() => ctx.navigate('problemReport')}
                  className="rounded-lg border border-orange-200 px-3 py-1.5 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
                >
                  問題回報
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
          <p className="text-xs text-gray-400">© 2024 橘子小舖 Orange Shop. All rights reserved.</p>
          <div className="flex gap-5">
            {['隱私權政策', '使用條款', '問題回報'].map((label) => (
              <button
                key={label}
                onClick={label === '問題回報' ? () => ctx.navigate('problemReport') : undefined}
                className="text-xs text-gray-400 transition-colors hover:text-gray-600"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}