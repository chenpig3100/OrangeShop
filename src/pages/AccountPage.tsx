import { useState } from 'react'
import type { AppContext } from '../types'
import { warehouseInfo } from '../mockData'

interface Props { ctx: AppContext }

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
      <div>
        <div className="text-xs text-gray-400 mb-0.5">{label}</div>
        <div className="text-sm font-semibold text-gray-800 font-mono">{value}</div>
      </div>
      <button
        onClick={copy}
        className={`ml-4 shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
          copied ? 'bg-green-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600'
        }`}
      >
        {copied ? '✓ 已複製' : '複製'}
      </button>
    </div>
  )
}

function PersonalInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-800">基本資料</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: '姓名', value: '王小明' },
            { label: '電子信箱', value: 'wang.xiaoming@gmail.com' },
            { label: '聯絡電話', value: '0912-345-678' },
            { label: '身分證字號', value: 'A1*******6（已驗證）' },
          ].map((field) => (
            <div key={field.label}>
              <label className="mb-1.5 block text-xs font-medium text-gray-500">{field.label}</label>
              <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800">
                {field.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-800">台灣收件地址</h3>
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700">
          <p>106 台北市大安區忠孝東路四段 100 號 5 樓</p>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600">
          儲存修改
        </button>
      </div>
    </div>
  )
}

function WarehouseInfo({ ctx }: { ctx: AppContext }) {
  return (
    <div>
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-400 p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-lg">日本倉庫地址</h3>
            <p className="text-orange-100 text-sm">您的專屬日本收件地址</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-green-300 animate-pulse" />
            已啟用
          </div>
        </div>
        <div className="text-xs text-orange-200">
          會員代碼：<span className="font-bold text-white text-sm">{warehouseInfo.memberCode}</span>
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-blue-50 border border-blue-100 p-4">
        <p className="text-sm text-blue-700 font-medium mb-1">📌 使用說明</p>
        <p className="text-sm text-blue-600 leading-relaxed">
          在日本購物網站結帳時，請將以下地址填入「收件地址（お届け先）」欄位。
          商品送達倉庫後，系統將自動通知您。
        </p>
      </div>

      <div className="space-y-3">
        <CopyField label="收件人姓名" value={warehouseInfo.recipientName} />
        <CopyField label="郵遞區號（〒）" value={warehouseInfo.postalCode} />
        <CopyField label="都道府縣" value={warehouseInfo.prefecture} />
        <CopyField label="市區町村" value={warehouseInfo.city} />
        <CopyField label="地址" value={warehouseInfo.address} />
        <CopyField label="電話號碼" value={warehouseInfo.phone} />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">完整地址（一鍵複製）</span>
        </div>
        <CopyField
          label="完整日本倉庫地址"
          value={`〒${warehouseInfo.postalCode} ${warehouseInfo.prefecture}${warehouseInfo.city}${warehouseInfo.address} ${warehouseInfo.memberCode} ${warehouseInfo.recipientName} TEL: ${warehouseInfo.phone}`}
        />
      </div>

      <div className="mt-6 rounded-xl border border-orange-100 bg-orange-50 p-4">
        <h4 className="text-sm font-semibold text-orange-700 mb-2">📦 購物後記得確認</h4>
        <ul className="space-y-1 text-sm text-gray-600">
          <li>✓ 地址填寫完整，包含會員代碼 CH001</li>
          <li>✓ 商品抵達後在「我的倉庫」查看包裹狀態</li>
          <li>✓ 如有問題請聯絡客服或提交問題回報</li>
        </ul>
      </div>

      <div className="mt-4 text-center">
        <button
          onClick={() => ctx.navigate('warehouse')}
          className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
        >
          前往我的倉庫查看包裹 →
        </button>
      </div>
    </div>
  )
}

function Security() {
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-800 mb-0.5">登入密碼</h4>
            <p className="text-sm text-gray-500">上次修改：2024-08-15</p>
          </div>
          <button className="rounded-lg border border-orange-200 px-4 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50">
            修改密碼
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-800 mb-0.5">兩步驟驗證</h4>
            <p className="text-sm text-gray-500">尚未啟用 — 建議開啟以保護帳號安全</p>
          </div>
          <button className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600">
            啟用
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-800 mb-0.5">登入紀錄</h4>
            <p className="text-sm text-gray-500">最近一次：2024-11-23 09:42 · 台灣</p>
          </div>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">
            查看全部
          </button>
        </div>
      </div>
    </div>
  )
}

function Transactions({ ctx }: { ctx: AppContext }) {
  const transactions = [
    { id: 'PAY-001', date: '2024-10-12', order: 'FWD-2024-003', amount: 450, status: '已完成', statusColor: 'text-green-600 bg-green-50' },
    { id: 'PAY-002', date: '2024-10-05', order: 'FWD-2024-002', amount: 1200, status: '已完成', statusColor: 'text-green-600 bg-green-50' },
    { id: 'PAY-003', date: '2024-09-20', order: 'FWD-2024-000', amount: 680, status: '已完成', statusColor: 'text-green-600 bg-green-50' },
  ]

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">交易紀錄</h3>
        <span className="text-sm text-gray-500">共 3 筆</span>
      </div>
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['交易日期', '訂單編號', '集運單', '金額', '狀態'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {transactions.map((tx) => (
              <tr key={tx.id} className="bg-white hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-600">{tx.date}</td>
                <td className="px-4 py-3 text-sm font-mono text-gray-800">{tx.id}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => { ctx.setSelectedOrderId(tx.order); ctx.navigate('orderDetail') }}
                    className="text-sm font-medium text-orange-500 hover:underline"
                  >
                    {tx.order}
                  </button>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-900">NT$ {tx.amount.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tx.statusColor}`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function AccountPage({ ctx }: Props) {
  const [activeTab, setActiveTab] = useState('warehouse')

  const tabs = [
    { id: 'personal', label: '個人資料' },
    { id: 'warehouse', label: '日本倉庫資訊' },
    { id: 'security', label: '帳號安全' },
    { id: 'transactions', label: '交易紀錄' },
  ]

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-8">
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-xl font-bold text-white">
              王
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">王小明</h1>
              <p className="text-sm text-gray-500">wang.xiaoming@gmail.com · 會員代碼 CH001</p>
            </div>
            <div className="ml-auto flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium text-green-600">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              倉庫已啟用
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-8">
        <div className="grid grid-cols-4 gap-8">
          {/* Sidebar tabs */}
          <div className="col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-white hover:text-orange-600'
                  }`}
                >
                  {tab.id === 'warehouse' && (
                    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                    </svg>
                  )}
                  {tab.label}
                  {tab.id === 'warehouse' && (
                    <span className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-orange-100 text-orange-600'}`}>
                      重要
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <div className="mt-6 rounded-xl bg-orange-50 border border-orange-100 p-4">
              <p className="text-xs text-orange-700 font-medium mb-1">🏭 倉庫狀態</p>
              <p className="text-xs text-gray-600">5 個包裹待處理</p>
              <button
                onClick={() => ctx.navigate('warehouse')}
                className="mt-2 text-xs font-semibold text-orange-600 hover:underline"
              >
                前往倉庫查看 →
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
              {activeTab === 'personal' && <PersonalInfo />}
              {activeTab === 'warehouse' && <WarehouseInfo ctx={ctx} />}
              {activeTab === 'security' && <Security />}
              {activeTab === 'transactions' && <Transactions ctx={ctx} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}