import { useState } from 'react'
import type { AppContext } from '../types'
import { packages, forwardingOrders } from '../mockData'

interface Props { ctx: AppContext }

export default function ProblemReportPage({ ctx }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [type, setType] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [relatedPkg, setRelatedPkg] = useState('')
  const [relatedOrder, setRelatedOrder] = useState('')

  const problemTypes = [
    '包裹未收到', '包裹損壞', '包裹重量異常', '集運訂單問題',
    '付款相關問題', '帳號或倉庫地址問題', '其他'
  ]

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FFF8F5] flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-sm border border-gray-100 text-center">
          <div className="mb-5 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h2 className="mb-2 text-xl font-bold text-gray-900">問題已送出！</h2>
          <p className="mb-1 text-gray-500">工單編號：<span className="font-mono font-semibold text-gray-800">TKT-20241123-0042</span></p>
          <p className="mb-6 text-sm text-gray-400">客服人員將在 1–2 個工作天內以 Email 回覆您</p>
          <div className="mb-6 rounded-xl bg-blue-50 border border-blue-100 p-4 text-left text-sm text-blue-700">
            <p className="font-medium mb-1">✉ 確認信已寄送至</p>
            <p>wang.xiaoming@gmail.com</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => ctx.navigate('home')}
              className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              返回首頁
            </button>
            <button
              onClick={() => { setSubmitted(false); setType(''); setSubject(''); setDescription('') }}
              className="flex-1 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              再提交一個問題
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-8">
          <h1 className="text-2xl font-bold text-gray-900">問題回報</h1>
          <p className="mt-1 text-gray-500">如有任何問題，請填寫以下表單，我們將盡快為您處理</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-8">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
              <div className="space-y-5">
                {/* Problem type */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    問題類型 <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {problemTypes.map((pt) => (
                      <button
                        key={pt}
                        onClick={() => setType(pt)}
                        className={`rounded-xl border px-3 py-2 text-sm font-medium text-left transition-all ${
                          type === pt
                            ? 'border-orange-400 bg-orange-50 text-orange-700'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-orange-200 hover:bg-orange-50'
                        }`}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    主旨 <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="簡要描述您的問題"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    問題描述 <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="請詳細說明您遇到的問題，包含發生時間、相關包裹或訂單資訊等，以便我們更快為您處理。"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"
                  />
                  <p className="mt-1 text-right text-xs text-gray-400">{description.length}/500</p>
                </div>

                {/* Related fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-600">
                      相關包裹
                      <span className="ml-1 text-gray-400 font-normal text-xs">（選填）</span>
                    </label>
                    <select
                      value={relatedPkg}
                      onChange={(e) => setRelatedPkg(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white"
                    >
                      <option value="">-- 選擇包裹 --</option>
                      {packages.map((p) => (
                        <option key={p.id} value={p.id}>{p.id} · {p.productName.slice(0, 20)}…</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-600">
                      相關集運單
                      <span className="ml-1 text-gray-400 font-normal text-xs">（選填）</span>
                    </label>
                    <select
                      value={relatedOrder}
                      onChange={(e) => setRelatedOrder(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white"
                    >
                      <option value="">-- 選擇集運單 --</option>
                      {forwardingOrders.map((o) => (
                        <option key={o.id} value={o.id}>{o.id}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* File upload placeholder */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-600">
                    附件
                    <span className="ml-1 text-gray-400 font-normal text-xs">（選填，可上傳截圖或照片）</span>
                  </label>
                  <div className="rounded-xl border-2 border-dashed border-gray-200 p-6 text-center hover:border-orange-300 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                      <p className="text-sm">拖放檔案至此，或點擊上傳</p>
                      <p className="text-xs">支援 JPG, PNG, PDF，單檔最大 10MB</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSubmitted(true)}
                  disabled={!type || !subject || !description}
                  className="w-full rounded-xl bg-orange-500 py-4 text-base font-bold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  送出問題
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="mb-3 font-semibold text-gray-800">聯絡方式</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-lg">✉</span>
                  <div>
                    <div className="font-medium text-gray-700">Email 客服</div>
                    <div className="text-gray-500">support@nichitsu.com</div>
                    <div className="text-xs text-gray-400">回覆時間 1–2 個工作天</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg">💬</span>
                  <div>
                    <div className="font-medium text-gray-700">LINE 客服</div>
                    <div className="text-gray-500">@nichitsu</div>
                    <div className="text-xs text-gray-400">週一至五 10:00–18:00</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <h4 className="mb-3 font-semibold text-blue-800">常見問題</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                {[
                  '包裹多久會入庫？',
                  '如何查看我的倉庫地址？',
                  '運費如何計算？',
                  '集運後多久可以收到？',
                ].map((q) => (
                  <li key={q}>
                    <button className="flex items-start gap-1.5 text-left hover:text-blue-900">
                      <span className="mt-0.5 text-blue-400">›</span>
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}