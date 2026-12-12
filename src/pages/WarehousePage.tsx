import { useState } from 'react'
import type { AppContext, Package } from '../types'
import { packages, forwardingOrders } from '../mockData'

interface Props {
  ctx: AppContext
  restricted?: boolean
}

const statusMap: Record<Package['status'], { label: string; color: string }> = {
  stored: { label: '已入庫', color: 'bg-green-50 text-green-600' },
  processing: { label: '處理中', color: 'bg-blue-50 text-blue-600' },
  waitingInfo: { label: '待補資料', color: 'bg-yellow-50 text-yellow-600' },
}

const orderStatusMap: Record<string, { label: string; color: string }> = {
  processing: { label: '倉庫處理中', color: 'bg-blue-50 text-blue-600' },
  inTransit: { label: '國際運輸中', color: 'bg-indigo-50 text-indigo-600' },
  arrivedTW: { label: '已抵台灣', color: 'bg-purple-50 text-purple-600' },
  awaitingPayment: { label: '等待付款', color: 'bg-orange-50 text-orange-600' },
  paid: { label: '已付款', color: 'bg-green-50 text-green-600' },
  delivering: { label: '台灣配送中', color: 'bg-teal-50 text-teal-600' },
  completed: { label: '已完成', color: 'bg-gray-100 text-gray-500' },
}

function PackageInfoModal({ pkg, onClose }: { pkg: Package; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h3 className="font-bold text-gray-900">包裹詳情</h3>
            <p className="text-xs text-gray-400 font-mono">{pkg.id}</p>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
            <span className="text-sm font-medium text-gray-700">狀態</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusMap[pkg.status].color}`}>
              {statusMap[pkg.status].label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: '追蹤號碼', value: pkg.trackingNumber },
              { label: '入庫日期', value: pkg.receivedDate },
              { label: '重量', value: `${pkg.weight} kg` },
              { label: '原產地', value: pkg.origin },
              { label: '購買商店', value: pkg.store },
              { label: '商品分類', value: pkg.category },
            ].map((field) => (
              <div key={field.label} className="rounded-xl border border-gray-100 p-3">
                <div className="text-xs text-gray-400 mb-0.5">{field.label}</div>
                <div className="text-sm font-semibold text-gray-800 font-mono">{field.value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-100 p-3">
            <div className="text-xs text-gray-400 mb-0.5">商品名稱</div>
            <div className="text-sm font-semibold text-gray-800">{pkg.productName}</div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-orange-100 bg-orange-50 p-3">
            <div className="text-xs text-gray-500">申報價值</div>
            <div className="text-sm font-bold text-orange-600">
              ¥{pkg.declaredValue.toLocaleString()} JPY
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-4">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-gray-100 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200"
          >
            關閉
          </button>
        </div>
      </div>
    </div>
  )
}

function CreateForwardingModal({
  selectedIds,
  onClose,
  onSuccess,
  ctx,
}: {
  selectedIds: string[]
  onClose: () => void
  onSuccess: () => void
  ctx: AppContext
}) {
  const [step, setStep] = useState<'form' | 'success'>('form')
  const selectedPkgs = packages.filter((p) => selectedIds.includes(p.id))
  const totalWeight = selectedPkgs.reduce((s, p) => s + p.weight, 0).toFixed(1)

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl text-center">
          <div className="mb-5 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="mb-2 text-xl font-bold text-gray-900">集運單已送出！</h3>
          <p className="mb-1 text-gray-500">集運單 FWD-2024-004 已成功建立</p>
          <p className="mb-6 text-sm text-gray-400">我們將在 1–2 個工作天內完成倉庫出貨，運費計算完成後將通知您付款。</p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              返回倉庫
            </button>
            <button
              onClick={() => { onClose(); ctx.navigate('orderDetail') }}
              className="flex-1 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              查看集運單
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h3 className="font-bold text-gray-900">建立集運單</h3>
            <p className="text-xs text-gray-400">已選擇 {selectedPkgs.length} 個包裹，合計 {totalWeight} kg</p>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
          {/* Selected packages */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">已選擇的包裹</h4>
            <div className="space-y-2">
              {selectedPkgs.map((pkg) => (
                <div key={pkg.id} className="flex items-center gap-3 rounded-xl bg-gray-50 border border-gray-100 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-500">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-mono text-gray-400">{pkg.id}</div>
                    <div className="text-sm font-medium text-gray-800 truncate">{pkg.productName}</div>
                  </div>
                  <div className="text-xs text-gray-500">{pkg.weight} kg</div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery method */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">配送方式</h4>
            <div className="space-y-2">
              {[
                { id: 'kuroneko', label: '黑貓宅急便（宅配到府）', estimate: '約 NT$600–1,200', days: '5–8 個工作天' },
                { id: 'seven', label: '7-ELEVEN 超商取貨', estimate: '約 NT$450–800', days: '5–8 個工作天' },
                { id: 'ems', label: 'EMS 國際快捷', estimate: '約 NT$1,000–2,000', days: '3–5 個工作天' },
              ].map((opt, i) => (
                <label key={opt.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${i === 0 ? 'border-orange-300 bg-orange-50' : 'border-gray-200 bg-white hover:border-orange-200'}`}>
                  <input type="radio" name="delivery" defaultChecked={i === 0} className="accent-orange-500" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800">{opt.label}</div>
                    <div className="text-xs text-gray-500">{opt.estimate} · {opt.days}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Recipient */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-700">台灣收件資訊</h4>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-gray-400">收件人</span><br /><span className="font-medium text-gray-800">王小明</span></div>
                <div><span className="text-gray-400">聯絡電話</span><br /><span className="font-medium text-gray-800">0912-345-678</span></div>
                <div className="col-span-2"><span className="text-gray-400">收件地址</span><br /><span className="font-medium text-gray-800">106 台北市大安區忠孝東路四段 100 號 5 樓</span></div>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-start gap-2">
              <svg className="h-5 w-5 shrink-0 text-red-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-red-700 mb-1">⚠ 請確認後再送出</p>
                <p className="text-sm text-red-600 leading-relaxed">
                  集運單送出後即無法取消或修改，請確認包裹與收件資訊皆正確。
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-4">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
            >
              返回修改
            </button>
            <button
              onClick={() => setStep('success')}
              className="flex-1 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
            >
              確認並送出集運單
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function PackagesTab({ ctx }: { ctx: AppContext }) {
  const [selected, setSelected] = useState<string[]>([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [viewPkg, setViewPkg] = useState<Package | null>(null)
  const [showForwarding, setShowForwarding] = useState(false)

  const searched = searchTerm.trim()
    ? packages.filter((p) =>
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.productName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : packages

  const filtered = statusFilter === 'all' ? searched : searched.filter((p) => p.status === statusFilter)

  const toggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const pkg = packages.find((p) => p.id === id)
    if (pkg?.status !== 'stored') return
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  const toggleAll = () => {
    const storableIds = filtered.filter((p) => p.status === 'stored').map((p) => p.id)
    const allSelected = storableIds.every((id) => selected.includes(id))
    setSelected(allSelected ? selected.filter((id) => !storableIds.includes(id)) : [...new Set([...selected, ...storableIds])])
  }

  return (
    <div>
      {/* Search bar */}
      <div className="mb-4 relative">
        <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          placeholder="搜尋包裹編號、追蹤號碼或商品名稱"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-10 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300 transition-colors"
          >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2">
          {[
            { value: 'all', label: '全部' },
            { value: 'stored', label: '已入庫' },
            { value: 'processing', label: '處理中' },
            { value: 'waitingInfo', label: '待補資料' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                statusFilter === f.value ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
              }`}
            >
              {f.label}
            </button>
          ))}
          {searchTerm && (
            <span className="flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1.5 text-xs font-medium text-orange-600">
              搜尋：{searchTerm}
              <button onClick={() => setSearchTerm('')} className="text-orange-400 hover:text-orange-600">×</button>
            </span>
          )}
        </div>
        {selected.length > 0 && (
          <button
            onClick={() => setShowForwarding(true)}
            className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            建立集運單（{selected.length} 件）
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <svg className="h-7 w-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <p className="text-base font-semibold text-gray-700 mb-1">找不到符合條件的包裹</p>
            <p className="text-sm text-gray-400 mb-4">請嘗試其他搜尋關鍵字或清除篩選條件</p>
            <button
              onClick={() => { setSearchTerm(''); setStatusFilter('all') }}
              className="rounded-lg border border-orange-200 px-4 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50"
            >
              清除搜尋條件
            </button>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-3 w-10" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded accent-orange-500"
                    onChange={toggleAll}
                    checked={filtered.filter((p) => p.status === 'stored').length > 0 &&
                      filtered.filter((p) => p.status === 'stored').every((p) => selected.includes(p.id))}
                  />
                </th>
                {['包裹編號', '追蹤號碼', '入庫日期', '重量', '商品名稱', '狀態'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((pkg) => {
                const isSelectable = pkg.status === 'stored'
                const isSelected = selected.includes(pkg.id)
                return (
                  <tr
                    key={pkg.id}
                    onClick={() => setViewPkg(pkg)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-orange-50 hover:bg-orange-100' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={!isSelectable}
                        onChange={(e) => toggle(pkg.id, e as unknown as React.MouseEvent)}
                        onClick={(e) => e.stopPropagation()}
                        className="h-4 w-4 rounded accent-orange-500 disabled:opacity-30"
                      />
                    </td>
                    <td className="px-4 py-4 text-xs font-mono font-semibold text-gray-700">{pkg.id}</td>
                    <td className="px-4 py-4 text-xs font-mono text-gray-500">{pkg.trackingNumber}</td>
                    <td className="px-4 py-4 text-xs text-gray-600">{pkg.receivedDate}</td>
                    <td className="px-4 py-4 text-xs text-gray-600">{pkg.weight} kg</td>
                    <td className="px-4 py-4 text-sm text-gray-800 max-w-[220px] truncate">{pkg.productName}</td>
                    <td className="px-4 py-4">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusMap[pkg.status].color}`}>
                        {statusMap[pkg.status].label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {selected.length === 0 && filtered.length > 0 && (
        <p className="mt-3 text-xs text-gray-400 text-center">
          點擊列可查看包裹詳情 · 勾選核取方塊可加入集運
        </p>
      )}

      {viewPkg && <PackageInfoModal pkg={viewPkg} onClose={() => setViewPkg(null)} />}
      {showForwarding && (
        <CreateForwardingModal
          selectedIds={selected}
          onClose={() => { setShowForwarding(false); setSelected([]) }}
          onSuccess={() => {}}
          ctx={ctx}
        />
      )}
    </div>
  )
}

function OrdersTab({ ctx }: { ctx: AppContext }) {
  const [filter, setFilter] = useState('active')
  const [hideCompleted, setHideCompleted] = useState(false)

  const filtered = forwardingOrders.filter((o) => {
    if (filter === 'active') return o.status !== 'completed'
    if (hideCompleted && o.status === 'completed') return false
    return true
  })

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        <div className="flex gap-2">
          {[{ value: 'active', label: '進行中' }, { value: 'all', label: '全部訂單' }].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                filter === f.value ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {filter === 'all' && (
          <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(e) => setHideCompleted(e.target.checked)}
              className="h-4 w-4 accent-orange-500"
            />
            隱藏已完成
          </label>
        )}
      </div>

      <div className="space-y-3">
        {filtered.map((order) => (
          <div key={order.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-gray-800">{order.id}</span>
                  {order.paymentStatus === 'awaiting' && (
                    <span className="animate-pulse rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-bold text-white">
                      待付款
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5">建立日期：{order.createdDate}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${orderStatusMap[order.status].color}`}>
                  {orderStatusMap[order.status].label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
              <span>📦 {order.packageCount} 個包裹</span>
              <span>🚚 {order.deliveryMethod}</span>
              <span>👤 {order.recipient}</span>
              {order.shippingFee && (
                <span className="font-semibold text-gray-800">NT$ {order.shippingFee.toLocaleString()}</span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {order.paymentStatus === 'awaiting' && (
                  <span className="text-xs text-red-500">付款截止：{order.paymentDeadline}</span>
                )}
                {order.paymentStatus === 'paid' && (
                  <span className="text-xs text-green-600">✓ 已付款</span>
                )}
              </div>
              <div className="flex gap-2">
                {order.paymentStatus === 'awaiting' && (
                  <button
                    onClick={() => { ctx.setSelectedOrderId(order.id); ctx.navigate('orderDetail') }}
                    className="rounded-lg bg-red-500 px-4 py-2 text-xs font-bold text-white hover:bg-red-600"
                  >
                    立即付款
                  </button>
                )}
                <button
                  onClick={() => { ctx.setSelectedOrderId(order.id); ctx.navigate('orderDetail') }}
                  className="rounded-lg border border-orange-200 px-4 py-2 text-xs font-medium text-orange-600 hover:bg-orange-50"
                >
                  查看詳情
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RestrictedWarehouse({ ctx }: { ctx: AppContext }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
        <svg className="h-10 w-10 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      </div>
      <h2 className="mb-2 text-2xl font-bold text-gray-800">您的日本倉庫帳號尚未完成設定</h2>
      <p className="mb-2 text-gray-500 max-w-md">
        倉庫帳號正在設定中，通常需要 1–2 個工作天。
        完成後您將可以開始使用日本倉庫服務。
      </p>
      <p className="mb-8 text-sm text-gray-400">如已過 2 個工作天仍未啟用，請聯絡客服。</p>
      <div className="flex gap-3">
        <button
          onClick={() => ctx.navigate('account')}
          className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
        >
          前往帳號 → 日本倉庫資訊
        </button>
        <button
          onClick={() => ctx.navigate('problemReport')}
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          聯絡客服
        </button>
      </div>
    </div>
  )
}

export default function WarehousePage({ ctx, restricted }: Props) {
  const [activeTab, setActiveTab] = useState('packages')

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-8">
          <h1 className="text-2xl font-bold text-gray-900">我的倉庫</h1>
          <p className="mt-1 text-gray-500">管理包裹、建立集運單、查看訂單狀態</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-8">
        {restricted ? (
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <RestrictedWarehouse ctx={ctx} />
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="mb-6 grid grid-cols-4 gap-4">
              {[
                { label: '倉庫包裹', value: packages.length, icon: '📦', color: 'text-orange-500' },
                { label: '已入庫', value: packages.filter((p) => p.status === 'stored').length, icon: '✅', color: 'text-green-500' },
                { label: '集運訂單', value: forwardingOrders.length, icon: '📋', color: 'text-blue-500' },
                { label: '待付款', value: forwardingOrders.filter((o) => o.paymentStatus === 'awaiting').length, icon: '💳', color: 'text-red-500' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-sm">{stat.label}</span>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mb-5 flex gap-1 border-b border-gray-200">
              {[{ id: 'packages', label: '我的包裹' }, { id: 'orders', label: '集運訂單' }].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 text-sm font-semibold border-b-2 transition-all -mb-px ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  {tab.id === 'orders' && ctx.hasUnpaidOrders && (
                    <span className="ml-1.5 rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">1</span>
                  )}
                </button>
              ))}
            </div>

            {activeTab === 'packages' && <PackagesTab ctx={ctx} />}
            {activeTab === 'orders' && <OrdersTab ctx={ctx} />}
          </>
        )}
      </div>
    </div>
  )
}