import { useState } from 'react'
import type { AppContext } from '../types'
import { brands, categories } from '../mockData'

interface Props { ctx: AppContext }

export default function BrandsPage({ ctx }: Props) {
  const [activeCategory, setActiveCategory] = useState('全部')
  const [reminderBrand, setReminderBrand] = useState<string | null>(null)

  const filtered = activeCategory === '全部'
    ? brands
    : brands.filter((b) => b.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-10">
          <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-orange-500">品牌目錄</div>
          <h1 className="text-3xl font-bold text-gray-900">日本品牌目錄</h1>
          <p className="mt-2 text-gray-500">精選日本各大購物平台與品牌，找到你喜愛的商品</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-10">
        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <span className="ml-1.5 rounded-full bg-white/30 px-1.5 py-0.5 text-xs">
                  {filtered.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Brand grid */}
        <div className="grid grid-cols-3 gap-6">
          {filtered.map((brand) => (
            <div key={brand.id} className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
              {/* Header */}
              <div className="mb-4 flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-white shadow-sm"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.name.length <= 4 ? brand.name : brand.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-gray-900 truncate">{brand.name}</h3>
                    <span className="shrink-0 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-600">
                      {brand.category}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{brand.nameJa}</div>
                </div>
              </div>

              <p className="flex-1 text-sm text-gray-500 leading-relaxed">{brand.description}</p>

              <button
                onClick={() => setReminderBrand(brand.name)}
                className="mt-5 flex items-center justify-center gap-2 w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                前往購物
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Reminder modal */}
      {reminderBrand && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setReminderBrand(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <span className="text-3xl">📍</span>
              </div>
            </div>
            <h3 className="mb-2 text-center text-xl font-bold text-gray-900">
              請記得使用您的日本倉庫地址！
            </h3>
            <p className="mb-2 text-center text-sm text-gray-500">
              您即將前往 <span className="font-semibold text-orange-600">{reminderBrand}</span> 購物
            </p>
            <div className="mb-6 rounded-xl bg-orange-50 border border-orange-100 p-4">
              <p className="text-sm text-orange-700 font-medium mb-1">⚠ 重要提醒</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                購物時請務必將「收件地址」填寫為您的<strong>日本倉庫地址</strong>，
                而非台灣地址。您可以在「帳號」→「日本倉庫資訊」找到您的個人倉庫地址。
              </p>
            </div>

            <div className="mb-4 rounded-lg bg-gray-50 p-3">
              <p className="text-xs text-gray-400 mb-1">查看我的倉庫地址</p>
              <button
                onClick={() => {
                  setReminderBrand(null)
                  ctx.navigate(ctx.isLoggedIn ? 'account' : 'login')
                }}
                className="text-sm font-semibold text-orange-600 hover:underline"
              >
                {ctx.isLoggedIn ? '前往帳號 → 日本倉庫資訊 →' : '請先登入查看倉庫地址 →'}
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setReminderBrand(null)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
              >
                取消
              </button>
              <button
                onClick={() => setReminderBrand(null)}
                className="flex-1 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                了解了，繼續購物
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}