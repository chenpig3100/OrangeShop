import type { AppContext } from '../types'
import { products, newsItems } from '../mockData'

interface Props { ctx: AppContext }

const steps = [
  { num: '01', icon: '👤', title: '註冊會員', desc: '免費建立帳號，取得個人倉庫地址' },
  { num: '02', icon: '📍', title: '取得倉庫地址', desc: '專屬日本倉庫地址，填入購物網站' },
  { num: '03', icon: '🛍️', title: '前往日本網站購物', desc: '輸入倉庫地址，盡情在日本網站購物' },
  { num: '04', icon: '📦', title: '商品抵達日本倉庫', desc: '包裹到達後立即通知，安全保管' },
  { num: '05', icon: '📋', title: '選擇包裹建立集運', desc: '勾選包裹，一鍵建立集運訂單' },
  { num: '06', icon: '✈️', title: '配送回台灣', desc: '付款後快速發貨，追蹤配送狀態' },
]

export default function HomePage({ ctx }: Props) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1560360482-d5588f13d530?w=1600&h=700&fit=crop&auto=format&q=80)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/60 to-transparent" />

        <div className="relative mx-auto max-w-[1440px] px-8 py-20">
          <div className="grid grid-cols-2 items-center gap-16">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-green-300 animate-pulse" />
                台灣最受歡迎的日本集運平台
              </div>
              <h1 className="mb-5 text-5xl font-bold leading-tight text-white">
                輕鬆購買日本商品，<br />
                <span className="text-amber-200">集中寄回台灣</span>
              </h1>
              <p className="mb-8 text-lg text-orange-100 leading-relaxed max-w-md">
                不需要信用卡、不需要日本地址，只需要我們的服務，
                就能輕鬆購買任何日本商品，安全配送到您手中。
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => ctx.navigate('register')}
                  className="rounded-xl bg-white px-7 py-3.5 font-semibold text-orange-600 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  開始使用
                </button>
                <button className="rounded-xl border-2 border-white/60 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10">
                  使用教學
                </button>
              </div>

              {/* Stats */}
              <div className="mt-10 flex gap-8">
                {[
                  { num: '50,000+', label: '註冊會員' },
                  { num: '98%', label: '客戶滿意度' },
                  { num: '3-7天', label: '平均到台天數' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-white">{s.num}</div>
                    <div className="text-sm text-orange-200">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flow visual */}
            <div className="flex items-center justify-center gap-4">
              {[
                { icon: '🇯🇵', label: '日本購物', sub: '千個品牌任您選', bg: 'from-red-50 to-orange-50', border: 'border-orange-200' },
                null,
                { icon: '🏭', label: '日本倉庫', sub: '安全保管您的包裹', bg: 'from-blue-50 to-indigo-50', border: 'border-blue-200' },
                null,
                { icon: '🇹🇼', label: '台灣收件', sub: '快速安全送到家', bg: 'from-green-50 to-emerald-50', border: 'border-green-200' },
              ].map((item, i) =>
                item === null ? (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="h-0.5 w-8 bg-white/60" />
                    <svg className="h-5 w-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                ) : (
                  <div key={item.label} className={`flex flex-col items-center gap-2 rounded-2xl border ${item.border} bg-white/90 px-5 py-5 text-center shadow-lg backdrop-blur-sm`}>
                    <span className="text-4xl">{item.icon}</span>
                    <span className="text-sm font-bold text-gray-800">{item.label}</span>
                    <span className="text-xs text-gray-500 max-w-[90px]">{item.sub}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1440px] px-8">
          <div className="mb-12 text-center">
            <div className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-500">
              簡單六步驟
            </div>
            <h2 className="text-3xl font-bold text-gray-900">如何使用橘子小舖？</h2>
            <p className="mt-3 text-gray-500">從註冊到收到商品，全程透明、安全、快速</p>
          </div>

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="rounded-2xl border border-orange-100 bg-gradient-to-b from-orange-50 to-white p-5 text-center transition-shadow hover:shadow-md">
                  <div className="mb-3 text-3xl">{step.icon}</div>
                  <div className="mb-1 text-xs font-bold text-orange-400">{step.num}</div>
                  <div className="mb-2 text-sm font-bold text-gray-800">{step.title}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{step.desc}</div>
                </div>
                {i < steps.length - 1 && (
                  <div className="absolute -right-2 top-1/2 z-10 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-orange-400 text-white">
                    <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => ctx.navigate('register')}
              className="rounded-xl bg-orange-500 px-8 py-3.5 font-semibold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md"
            >
              立即免費註冊 →
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-[#FFF8F5]">
        <div className="mx-auto max-w-[1440px] px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-green-500">熱門推薦</div>
              <h2 className="text-3xl font-bold text-gray-900">本季必買商品</h2>
              <p className="mt-2 text-gray-500">由專業編輯精選，最受台灣買家喜愛的日本商品</p>
            </div>
            <button
              onClick={() => ctx.navigate('featured')}
              className="rounded-lg border border-green-200 px-4 py-2 text-sm font-medium text-green-600 transition-colors hover:bg-green-50"
            >
              查看全部推薦 →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg">
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-orange-600 shadow-sm backdrop-blur-sm">
                    {product.brand}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                  <p className="mb-4 text-sm text-gray-500 leading-relaxed line-clamp-2">{product.description}</p>
                  <button
                    onClick={() => ctx.navigate('brands')}
                    className="w-full rounded-xl bg-green-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-600"
                  >
                    前往購物
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1440px] px-8">
          <div className="mb-10">
            <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-orange-500">最新消息</div>
            <h2 className="text-3xl font-bold text-gray-900">平台公告與優惠</h2>
          </div>

          <div className="grid grid-cols-4 gap-5">
            {newsItems.map((news) => (
              <div key={news.id} className="group cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
                <div className={`mb-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${news.tagColor}`}>
                  {news.tag}
                </div>
                <p className="mb-2 text-xs text-gray-400">{news.date}</p>
                <h3 className="mb-2 text-sm font-bold text-gray-800 leading-snug line-clamp-2 group-hover:text-orange-500">
                  {news.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{news.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-16">
        <div className="mx-auto max-w-[1440px] px-8 text-center">
          <h2 className="mb-3 text-3xl font-bold text-white">立即開始您的日本購物之旅</h2>
          <p className="mb-8 text-orange-100">免費註冊，5 分鐘取得日本倉庫地址，開始買遍日本</p>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => ctx.navigate('register')}
              className="rounded-xl bg-white px-8 py-3.5 font-semibold text-orange-600 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              免費開始使用
            </button>
            <button
              onClick={() => ctx.navigate('brands')}
              className="rounded-xl border-2 border-white/60 px-8 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
            >
              瀏覽日本品牌
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}