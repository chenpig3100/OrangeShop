import { useState } from 'react'
import type { AppContext } from '../types'

interface Props {
  type: 'login' | 'register' | 'emailVerified' | 'warehousePending'
  ctx: AppContext
}

function FormInput({
  label, type = 'text', placeholder, value, onChange,
}: {
  label: string; type?: string; placeholder?: string; value: string; onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
      />
    </div>
  )
}

function LoginForm({ ctx }: { ctx: AppContext }) {
  const [email, setEmail] = useState('wang.xiaoming@gmail.com')
  const [password, setPassword] = useState('••••••••')
  const [remember, setRemember] = useState(false)

  const handleLogin = () => {
    ctx.login()
    ctx.navigate('warehouse')
  }

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">歡迎回來</h2>
        <p className="mt-1 text-sm text-gray-500">登入您的日吉通帳號</p>
      </div>

      <div className="space-y-4">
        <FormInput label="電子信箱" type="email" placeholder="your@email.com" value={email} onChange={setEmail} />
        <FormInput label="密碼" type="password" placeholder="••••••••" value={password} onChange={setPassword} />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 accent-orange-500"
            />
            <span className="text-sm text-gray-600">記住我</span>
          </label>
          <button className="text-sm font-medium text-orange-500 hover:text-orange-600">忘記密碼？</button>
        </div>

        <button
          onClick={handleLogin}
          className="w-full rounded-xl bg-orange-500 py-3.5 font-semibold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md"
        >
          登入
        </button>
      </div>

      <div className="mt-6 text-center">
        <span className="text-sm text-gray-500">還沒有帳號？</span>{' '}
        <button
          onClick={() => ctx.navigate('register')}
          className="text-sm font-semibold text-orange-500 hover:text-orange-600"
        >
          免費註冊
        </button>
      </div>

      <div className="mt-6 rounded-xl bg-orange-50 border border-orange-100 p-4 text-center">
        <p className="text-xs text-gray-500 mb-1">🎯 原型示範帳號</p>
        <p className="text-xs text-orange-600 font-medium">按下「登入」即可以王小明身份進入系統</p>
      </div>
    </div>
  )
}

function RegisterForm({ ctx }: { ctx: AppContext }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900">建立帳號</h2>
        <p className="mt-1 text-sm text-gray-500">免費加入，立即取得日本倉庫地址</p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormInput label="姓名" placeholder="王小明" value={name} onChange={setName} />
          <FormInput label="聯絡電話" placeholder="09xx-xxx-xxx" value={phone} onChange={setPhone} />
        </div>
        <FormInput label="電子信箱" type="email" placeholder="your@email.com" value={email} onChange={setEmail} />
        <div className="grid grid-cols-2 gap-4">
          <FormInput label="密碼" type="password" placeholder="至少 8 個字元" value={password} onChange={setPassword} />
          <FormInput label="確認密碼" type="password" placeholder="再次輸入密碼" value={confirm} onChange={setConfirm} />
        </div>

        <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
          <p className="text-xs text-blue-700">
            📌 注意：完成帳號驗證後，系統將自動為您建立日本倉庫帳號，
            通常需要 1–2 個工作天，期間我們會以 Email 通知您。
          </p>
        </div>

        <div className="flex items-start gap-2">
          <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-orange-500" defaultChecked />
          <label className="text-xs text-gray-500 leading-relaxed">
            我已閱讀並同意日吉通的
            <button className="text-orange-500 hover:underline mx-0.5">服務條款</button>
            與
            <button className="text-orange-500 hover:underline mx-0.5">隱私權政策</button>
          </label>
        </div>

        <button
          onClick={() => ctx.navigate('emailVerified')}
          className="w-full rounded-xl bg-orange-500 py-3.5 font-semibold text-white shadow-sm transition-all hover:bg-orange-600"
        >
          建立帳號
        </button>
      </div>

      <div className="mt-6 text-center">
        <span className="text-sm text-gray-500">已有帳號？</span>{' '}
        <button
          onClick={() => ctx.navigate('login')}
          className="text-sm font-semibold text-orange-500 hover:text-orange-600"
        >
          立即登入
        </button>
      </div>
    </div>
  )
}

function EmailVerified({ ctx }: { ctx: AppContext }) {
  return (
    <div className="text-center py-6">
      <div className="mb-5 flex justify-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs">🎉</span>
        </div>
      </div>

      <h2 className="mb-2 text-2xl font-bold text-gray-900">註冊完成！</h2>
      <p className="mb-6 text-gray-500 leading-relaxed max-w-xs mx-auto">
        您的日本倉庫資訊已準備完成，<br />現在可以開始使用日本網站購物。
      </p>

      <div className="mb-6 rounded-2xl border border-green-100 bg-green-50 p-5 text-left">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🏭</span>
          <h3 className="font-semibold text-green-700">日本倉庫已啟用</h3>
          <span className="ml-auto rounded-full bg-green-200 px-2 py-0.5 text-xs font-bold text-green-700">已就緒</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          您的專屬日本倉庫地址已建立完成。前往「帳號 → 日本倉庫資訊」查看完整地址，
          並在日本購物網站結帳時填入即可。
        </p>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => { ctx.login(); ctx.navigate('account') }}
          className="w-full rounded-xl bg-orange-500 py-3.5 font-semibold text-white transition-colors hover:bg-orange-600"
        >
          查看日本倉庫資訊
        </button>
        <button
          onClick={() => { ctx.login(); ctx.navigate('brands') }}
          className="w-full rounded-xl border border-orange-200 py-3.5 font-semibold text-orange-600 transition-colors hover:bg-orange-50"
        >
          開始逛日本品牌
        </button>
      </div>
    </div>
  )
}

function WarehousePending({ ctx }: { ctx: AppContext }) {
  return (
    <div className="text-center py-6">
      <div className="mb-6 flex justify-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
          <span className="text-4xl">⏳</span>
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-white opacity-75" />
          </span>
        </div>
      </div>
      <h2 className="mb-2 text-2xl font-bold text-gray-900">日本倉庫帳號建立中</h2>
      <p className="mb-2 text-gray-500">您的 Email 已驗證完成，倉庫帳號正在設定中</p>
      <p className="mb-8 text-sm text-gray-400">通常需要 1–2 個工作天，完成後將寄送 Email 通知</p>

      <div className="mb-6 space-y-3">
        {[
          { label: 'Email 驗證', done: true },
          { label: '日本倉庫帳號建立', done: false, active: true },
          { label: '取得倉庫地址', done: false },
          { label: '開始購物', done: false },
        ].map((step) => (
          <div key={step.label} className={`flex items-center gap-3 rounded-xl p-3.5 ${
            step.done ? 'bg-green-50' : step.active ? 'bg-orange-50 border border-orange-100' : 'bg-gray-50'
          }`}>
            <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              step.done ? 'bg-green-500' : step.active ? 'bg-orange-400' : 'bg-gray-200'
            }`}>
              {step.done ? (
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : step.active ? (
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              )}
            </div>
            <span className={`text-sm font-medium ${
              step.done ? 'text-green-700' : step.active ? 'text-orange-700' : 'text-gray-400'
            }`}>
              {step.label}
            </span>
            {step.active && <span className="ml-auto text-xs text-orange-500 font-medium">處理中…</span>}
            {step.done && <span className="ml-auto text-xs text-green-500 font-medium">✓ 完成</span>}
          </div>
        ))}
      </div>

      <button
        onClick={() => { ctx.login(); ctx.navigate('warehouse') }}
        className="w-full rounded-xl bg-orange-500 py-3.5 font-semibold text-white transition-colors hover:bg-orange-600"
      >
        進入我的帳號（示範）
      </button>
    </div>
  )
}

export default function AuthPages({ type, ctx }: Props) {
  const isNarrow = type === 'login' || type === 'emailVerified' || type === 'warehousePending'

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-[#FFF8F5]">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-2/5 flex-col justify-between bg-gradient-to-br from-orange-500 to-orange-600 p-12">
        <div>
          <button onClick={() => ctx.navigate('home')} className="flex items-center gap-2.5 mb-12">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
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
            <span className="text-xl font-bold text-white">橘子小舖</span>
          </button>
          <h2 className="text-3xl font-bold text-white leading-snug mb-4">
            輕鬆購買日本商品，<br />集中寄回台灣
          </h2>
          <p className="text-orange-100 leading-relaxed">
            加入超過 50,000 位台灣買家，享受最便利的日本集運服務。
          </p>
        </div>

        <div className="space-y-4">
          {[
            { icon: '📦', text: '個人日本倉庫地址，免費取得' },
            { icon: '✈️', text: '多包裹合併集運，節省運費' },
            { icon: '🔒', text: '全程追蹤，安全送達台灣' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm text-orange-100">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className={`w-full ${isNarrow ? 'max-w-sm' : 'max-w-lg'} rounded-2xl bg-white p-8 shadow-sm border border-gray-100`}>
          {type === 'login' && <LoginForm ctx={ctx} />}
          {type === 'register' && <RegisterForm ctx={ctx} />}
          {type === 'emailVerified' && <EmailVerified ctx={ctx} />}
          {type === 'warehousePending' && <WarehousePending ctx={ctx} />}
        </div>
      </div>
    </div>
  )
}