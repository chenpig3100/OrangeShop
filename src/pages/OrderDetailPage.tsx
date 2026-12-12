import { useState } from 'react'
import type { AppContext } from '../types'
import { forwardingOrders, packages } from '../mockData'

interface Props { ctx: AppContext }

const trackingSteps = [
  '集運單已建立',
  '日本倉庫處理中',
  '日本出庫',
  '國際運輸中',
  '抵達台灣',
  '等待付款',
  '已付款',
  '台灣配送中',
  '已完成',
]

type PaymentState = 'calculating' | 'awaiting' | 'paid' | 'failed' | 'processing'

function CountdownBadge({ deadline }: { deadline: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3">
      <svg className="h-5 w-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <div className="text-xs text-red-400">付款截止時間</div>
        <div className="text-sm font-bold text-red-600">{deadline}</div>
      </div>
      <div className="ml-auto text-right">
        <div className="text-xs text-gray-400">剩餘時間</div>
        <div className="text-lg font-bold text-red-600 font-mono">47:23:15</div>
      </div>
    </div>
  )
}

function PaymentSection({ state, onStateChange }: { state: PaymentState; onStateChange: (s: PaymentState) => void }) {
  const order = forwardingOrders[0]

  const stateButtons: { s: PaymentState; label: string }[] = [
    { s: 'calculating', label: '運費計算中' },
    { s: 'awaiting', label: '待付款' },
    { s: 'processing', label: '付款處理中' },
    { s: 'paid', label: '已付款' },
    { s: 'failed', label: '付款失敗' },
  ]

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-gray-900">運費與付款</h3>
        {/* State switcher for prototype */}
        <div className="flex gap-1 flex-wrap justify-end">
          {stateButtons.map(({ s, label }) => (
            <button
              key={s}
              onClick={() => onStateChange(s)}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-all ${
                state === s ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {state === 'calculating' && (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="mb-4 relative flex h-14 w-14 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-orange-100" />
              <div className="absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-1">運費計算中</h4>
            <p className="text-sm text-gray-500">我們正在計算您的包裹運費，通常需要 1 個工作天</p>
          </div>
        )}

        {state === 'awaiting' && (
          <div className="space-y-4">
            <CountdownBadge deadline={order.paymentDeadline!} />
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">包裹重量</span>
                <span className="text-sm font-medium text-gray-800">2.1 kg</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">配送方式</span>
                <span className="text-sm font-medium text-gray-800">{order.deliveryMethod}</span>
              </div>
              <div className="border-t border-gray-200 my-3" />
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800">應付運費</span>
                <span className="text-2xl font-bold text-orange-500">NT$ {order.shippingFee?.toLocaleString()}</span>
              </div>
            </div>
            <div className="rounded-xl bg-yellow-50 border border-yellow-100 p-3 text-xs text-yellow-700">
              ⚠ 請於 72 小時內完成付款，逾期訂單將自動取消。
            </div>
            <button
              onClick={() => onStateChange('processing')}
              className="w-full rounded-xl bg-orange-500 py-4 font-bold text-white text-base shadow-sm transition-all hover:bg-orange-600 hover:shadow-md"
            >
              立即付款 NT$ {order.shippingFee?.toLocaleString()}
            </button>
          </div>
        )}

        {state === 'processing' && (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="mb-4 relative flex h-14 w-14 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
              <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-1">付款處理中</h4>
            <p className="text-sm text-gray-500 mb-4">請稍候，正在確認您的付款…</p>
            <button onClick={() => onStateChange('paid')} className="text-xs text-orange-500 hover:underline">（示範：模擬付款成功）</button>
            <button onClick={() => onStateChange('failed')} className="text-xs text-red-400 hover:underline mt-1">（示範：模擬付款失敗）</button>
          </div>
        )}

        {state === 'paid' && (
          <div className="space-y-4">
            <div className="flex flex-col items-center py-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <svg className="h-7 w-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-green-700 mb-1">付款成功！</h4>
              <p className="text-sm text-gray-500">運費 NT$ {order.shippingFee?.toLocaleString()} 已確認收款</p>
            </div>
            <div className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm text-green-700">
              <p className="font-medium mb-1">接下來的步驟</p>
              <p>台灣配送將於 1–2 個工作天內安排，您可在此頁面追蹤配送狀態。</p>
            </div>
          </div>
        )}

        {state === 'failed' && (
          <div className="space-y-4">
            <div className="flex flex-col items-center py-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                <svg className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-red-700 mb-1">付款失敗</h4>
              <p className="text-sm text-gray-500">交易未能完成，請確認付款資訊後重試</p>
            </div>
            <CountdownBadge deadline={order.paymentDeadline!} />
            <button
              onClick={() => onStateChange('awaiting')}
              className="w-full rounded-xl bg-orange-500 py-3.5 font-semibold text-white hover:bg-orange-600"
            >
              重新付款
            </button>
            <button
              onClick={() => {}}
              className="w-full rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              聯絡客服
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function OrderDetailPage({ ctx }: Props) {
  const [paymentState, setPaymentState] = useState<PaymentState>('awaiting')
  const order = forwardingOrders[0]
  const orderPackages = packages.slice(0, 2)
  const currentStep = paymentState === 'paid' ? 6 : paymentState === 'processing' ? 5 : 5

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={() => ctx.navigate('warehouse')}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              我的倉庫
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-gray-700">集運訂單詳情</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-mono">{order.id}</h1>
              <p className="text-sm text-gray-500 mt-0.5">建立日期：{order.createdDate}</p>
            </div>
            {paymentState === 'awaiting' && (
              <span className="animate-pulse rounded-full bg-red-500 px-4 py-1.5 text-sm font-bold text-white">
                待付款
              </span>
            )}
            {paymentState === 'paid' && (
              <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-bold text-green-600">
                ✓ 已付款
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-8">
        <div className="grid grid-cols-3 gap-7">
          {/* Left column */}
          <div className="col-span-2 space-y-6">
            {/* Order summary */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-900">訂單摘要</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '訂單編號', value: order.id },
                  { label: '建立日期', value: order.createdDate },
                  { label: '包裹數量', value: `${order.packageCount} 件` },
                  { label: '配送方式', value: order.deliveryMethod },
                  { label: '收件人', value: order.recipient },
                  { label: '收件地址', value: '台北市大安區忠孝東路四段 100 號' },
                ].map((f) => (
                  <div key={f.label}>
                    <div className="text-xs text-gray-400 mb-0.5">{f.label}</div>
                    <div className="text-sm font-medium text-gray-800">{f.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Included packages */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-900">包含的包裹</h3>
              <div className="space-y-3">
                {orderPackages.map((pkg) => (
                  <div key={pkg.id} className="flex items-center gap-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-mono text-gray-400">{pkg.id} · {pkg.trackingNumber}</div>
                      <div className="text-sm font-semibold text-gray-800 truncate">{pkg.productName}</div>
                      <div className="text-xs text-gray-500">{pkg.weight} kg · {pkg.category}</div>
                    </div>
                    <div className="text-xs text-gray-500">¥{pkg.declaredValue.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tracking timeline */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-5 font-bold text-gray-900">配送追蹤</h3>
              <div className="relative">
                <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-gray-100" />
                <div
                  className="absolute left-3.5 top-0 w-0.5 bg-orange-400 transition-all duration-700"
                  style={{ height: `${(currentStep / (trackingSteps.length - 1)) * 100}%` }}
                />
                <div className="space-y-0">
                  {trackingSteps.map((step, i) => {
                    const done = i < currentStep
                    const active = i === currentStep
                    const future = i > currentStep
                    return (
                      <div key={step} className="relative flex items-start gap-4 pb-5 last:pb-0">
                        <div className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                          done ? 'border-orange-400 bg-orange-400' :
                          active ? 'border-orange-500 bg-white' :
                          'border-gray-200 bg-white'
                        }`}>
                          {done ? (
                            <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : active ? (
                            <span className="h-3 w-3 rounded-full bg-orange-500 animate-pulse" />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-gray-200" />
                          )}
                        </div>
                        <div className={`flex-1 pt-0.5 ${future ? 'opacity-40' : ''}`}>
                          <div className={`text-sm font-semibold ${done || active ? 'text-gray-900' : 'text-gray-400'}`}>
                            {step}
                          </div>
                          {done && i === 0 && <div className="text-xs text-gray-400 mt-0.5">{order.createdDate}</div>}
                          {active && <div className="text-xs text-orange-500 mt-0.5 font-medium">目前狀態</div>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-1 space-y-5">
            <PaymentSection state={paymentState} onStateChange={setPaymentState} />

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="mb-3 font-semibold text-gray-800 text-sm">需要協助？</h4>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                如有包裹或訂單相關問題，請透過問題回報功能聯絡客服。
              </p>
              <button
                onClick={() => ctx.navigate('problemReport')}
                className="w-full rounded-xl border border-orange-200 py-2.5 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
              >
                提交問題回報
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}