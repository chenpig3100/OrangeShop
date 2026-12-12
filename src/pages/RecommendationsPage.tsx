import { useState } from 'react'
import type { AppContext } from '../types'

interface Props { ctx: AppContext }

const mockPosts = [
  {
    id: 'r1',
    author: '陳小美',
    initial: '陳',
    avatarColor: 'bg-pink-400',
    date: '2024-11-20',
    title: 'UNIQLO 極輕羽絨外套真的超值！台灣買不到的顏色',
    brand: 'UNIQLO',
    product: 'Ultra Light Down Jacket（藕粉色 M）',
    content: '用橘子小舖買了夢寐以求的藕粉色羽絨外套，台灣完全缺貨的顏色！集運過來才花了 NT$350 運費，整件外套加運費也才 NT$1,800 左右。質感超好，比在台灣買便宜將近 30%。包裹從日本到台灣才 5 天，強烈推薦給想買 UNIQLO 日本限定款的朋友！',
    imageUrl: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 42,
    comments: 8,
    tag: '服飾',
    tagColor: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'r2',
    author: '林大為',
    initial: '林',
    avatarColor: 'bg-indigo-400',
    date: '2024-11-18',
    title: 'Sony WH-1000XM5 從 Yodobashi 買比台灣便宜 NT$2,000！',
    brand: 'Yodobashi',
    product: 'Sony WH-1000XM5（黑色）',
    content: '研究了很久，決定透過橘子小舖從 Yodobashi 買 Sony 耳機。日本定價 ¥38,000，換算台幣加上運費大約 NT$9,200，台灣原廠建議售價要 NT$11,990！整個省了快 NT$2,800。包裹包裝很完整，商品全新完好。橘子小舖的包裹照片功能讓我收到前就可以確認商品狀態，超安心！',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 89,
    comments: 21,
    tag: '電子產品',
    tagColor: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'r3',
    author: '張曉玲',
    initial: '張',
    avatarColor: 'bg-amber-400',
    date: '2024-11-15',
    title: 'Hobonichi 2025 手帳開箱！Loft 限定版台灣沒有賣',
    brand: 'Loft',
    product: 'Hobonichi Techo 2025（A6 日文版 + 限定封面）',
    content: '每年都在等 Hobonichi 新年度手帳！今年透過橘子小舖在 Loft 官網買了 2025 日文版搭配限定豬年封面組合，台灣根本買不到這個配色。下單後三天入庫，隔天就建立集運，總共一週內就收到了！集運費用 NT$180，超划算。已經是第三年用橘子小舖買手帳了，每次都很滿意。',
    imageUrl: 'https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 67,
    comments: 14,
    tag: '文具雜貨',
    tagColor: 'bg-orange-50 text-orange-600',
  },
  {
    id: 'r4',
    author: '李志明',
    initial: '李',
    avatarColor: 'bg-green-500',
    date: '2024-11-10',
    title: 'SK-II 神仙水從 COSME.NET 買最划算！附上比價心得',
    brand: 'COSME.NET',
    product: 'SK-II Facial Treatment Essence 230ml',
    content: '比較了幾個平台，COSME.NET 配合 @cosme 會員點數回饋，買兩瓶神仙水 230ml 等於打八折。透過橘子小舖買兩瓶重量 1.2kg，集運費用才 NT$280。算下來每瓶比台灣免稅店還便宜 NT$600！包裹來的時候有詳細的商品照片，正品無誤。以後的保養品都要這樣買了！',
    imageUrl: 'https://images.unsplash.com/photo-1608611507529-9e94843ca341?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 103,
    comments: 35,
    tag: '美妝保養',
    tagColor: 'bg-pink-50 text-pink-600',
  },
  {
    id: 'r5',
    author: '王美如',
    initial: '王',
    avatarColor: 'bg-teal-400',
    date: '2024-11-05',
    title: 'MUJI 大量採購心得：收納盒一次買齊省運費',
    brand: 'MUJI',
    product: '聚丙烯收納盒（多尺寸組合）',
    content: '趁著 MUJI 會員日買了一整套收納盒，共 12 件，重量加起來 4.5kg。重物集運選了黑貓宅配，運費 NT$650，平均每個盒子才多 NT$54 運費，超合算！台灣 MUJI 經常缺貨，日本網站貨源充足、尺寸齊全。橘子小舖的倉庫幫我把 12 個零散包裹集中成一箱，大大節省了運費。',
    imageUrl: 'https://images.unsplash.com/photo-1760243875215-ab1776acf7d6?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 55,
    comments: 12,
    tag: '生活用品',
    tagColor: 'bg-teal-50 text-teal-600',
  },
  {
    id: 'r6',
    author: '黃俊傑',
    initial: '黃',
    avatarColor: 'bg-orange-400',
    date: '2024-10-28',
    title: 'GU 秋冬新品大購物！5 件外套集運只要 NT$420',
    brand: 'GU',
    product: 'GU 秋冬外套 × 5 件（多款式）',
    content: 'GU 秋冬新品上市，台灣這邊根本沒有引進這幾個款式。一口氣買了 5 件外套，包含鋪棉大衣、格紋外套、連帽衛衣各色。總重量 3.2kg，集運費用 NT$420，平均每件多付 NT$84。台灣同款在 GU 台灣要貴 20%，算下來省了不少。橘子小舖從下單到收到台灣只花了 8 天，速度很快！',
    imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&h=450&fit=crop&auto=format&q=80',
    likes: 38,
    comments: 9,
    tag: '服飾',
    tagColor: 'bg-blue-50 text-blue-600',
  },
]

function CreateModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [title, setTitle] = useState('')
  const [brand, setBrand] = useState('')
  const [product, setProduct] = useState('')
  const [content, setContent] = useState('')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h3 className="font-bold text-gray-900">分享我的推薦</h3>
            <p className="text-xs text-gray-400">告訴大家你的日本購物心得</p>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              推薦標題 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="例：UNIQLO 極輕羽絨外套台灣買不到的顏色！"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                品牌 / 商店 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="例：UNIQLO"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">商品名稱</label>
              <input
                type="text"
                placeholder="例：Ultra Light Down Jacket"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              購買心得 / 推薦內容 <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={5}
              placeholder="分享你的購買過程、商品品質、集運體驗…讓更多人參考你的心得！"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"
            />
            <p className="mt-1 text-right text-xs text-gray-400">{content.length}/1000</p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-600">
              商品照片
              <span className="ml-1 text-xs font-normal text-gray-400">（選填）</span>
            </label>
            <div className="rounded-xl border-2 border-dashed border-gray-200 p-6 text-center hover:border-orange-300 transition-colors cursor-pointer">
              <div className="flex flex-col items-center gap-2 text-gray-400">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                <p className="text-sm">點擊或拖放照片至此</p>
                <p className="text-xs">JPG、PNG，最多 5 張</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-4">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              取消
            </button>
            <button
              onClick={onSuccess}
              disabled={!title || !brand || !content}
              className="flex-1 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              發布推薦
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl text-center">
        <div className="mb-5 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
            <svg className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <h3 className="mb-2 text-xl font-bold text-gray-900">推薦已發布！</h3>
        <p className="mb-6 text-sm text-gray-500 leading-relaxed">
          感謝你分享購物心得！你的推薦已經出現在好評分享頁面，幫助更多買家做出更好的選擇。
        </p>
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
        >
          繼續瀏覽推薦
        </button>
      </div>
    </div>
  )
}

export default function RecommendationsPage({ ctx }: Props) {
  const [showCreate, setShowCreate] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [sortBy, setSortBy] = useState('latest')

  const handleSuccess = () => {
    setShowCreate(false)
    setShowSuccess(true)
  }

  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-10">
          <div className="flex items-end justify-between">
            <div>
              <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-orange-500">社群推薦</div>
              <h1 className="text-3xl font-bold text-gray-900">好評分享</h1>
              <p className="mt-2 text-gray-500 max-w-xl">
                瀏覽橘子小舖會員的真實日本購物心得與商品推薦。
                找到靈感，分享你的購物故事！
              </p>
            </div>
            <button
              onClick={() => ctx.isLoggedIn ? setShowCreate(true) : ctx.navigate('login')}
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              分享我的推薦
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-10">
        {/* Stats bar */}
        <div className="mb-8 flex items-center gap-8 rounded-2xl bg-white border border-gray-100 px-6 py-4 shadow-sm">
          {[
            { num: '1,240', label: '篇推薦' },
            { num: '32,800', label: '次閱讀' },
            { num: '95%', label: '好評率' },
            { num: '450+', label: '推薦會員' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-xl font-bold text-orange-500">{s.num}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-gray-500">排序：</span>
            {[{ v: 'latest', l: '最新' }, { v: 'popular', l: '最多好評' }].map(({ v, l }) => (
              <button
                key={v}
                onClick={() => setSortBy(v)}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
                  sortBy === v ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Posts feed */}
        <div className="space-y-6">
          {mockPosts.map((post) => (
            <div key={post.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md">
              <div className="grid grid-cols-5">
                {/* Image */}
                <div className="col-span-2 relative overflow-hidden bg-gray-100">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 min-h-[240px]"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${post.tagColor}`}>
                      {post.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="col-span-3 flex flex-col p-6">
                  {/* Author */}
                  <div className="mb-3 flex items-center gap-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${post.avatarColor}`}>
                      {post.initial}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">{post.author}</div>
                      <div className="text-xs text-gray-400">{post.date}</div>
                    </div>
                    <div className="ml-auto rounded-full bg-orange-50 border border-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-600">
                      {post.brand}
                    </div>
                  </div>

                  <h3 className="mb-2 text-base font-bold text-gray-900 leading-snug group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>

                  <div className="mb-2 text-xs text-gray-400">
                    商品：{post.product}
                  </div>

                  <p className="flex-1 text-sm text-gray-600 leading-relaxed line-clamp-4">
                    {post.content}
                  </p>

                  <div className="mt-4 flex items-center gap-5 border-t border-gray-50 pt-4">
                    <button className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-orange-500 transition-colors">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes} 個讚
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-500 transition-colors">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                      </svg>
                      {post.comments} 則留言
                    </button>
                    <button className="ml-auto rounded-lg border border-orange-200 px-3 py-1.5 text-xs font-medium text-orange-600 hover:bg-orange-50 transition-colors">
                      查看完整推薦
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div className="mt-10 text-center">
          <button className="rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-orange-300 hover:text-orange-600">
            載入更多推薦
          </button>
        </div>

        {/* CTA to share */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-400 p-8 text-center text-white">
          <h3 className="mb-2 text-xl font-bold">也有日本購物心得想分享嗎？</h3>
          <p className="mb-5 text-orange-100 text-sm">
            加入橘子小舖社群，分享你的日本購物推薦，幫助更多買家找到好商品！
          </p>
          <button
            onClick={() => ctx.isLoggedIn ? setShowCreate(true) : ctx.navigate('login')}
            className="rounded-xl bg-white px-7 py-3 font-semibold text-orange-600 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            分享我的推薦
          </button>
        </div>
      </div>

      {showCreate && (
        <CreateModal onClose={() => setShowCreate(false)} onSuccess={handleSuccess} />
      )}
      {showSuccess && (
        <SuccessModal onClose={() => setShowSuccess(false)} />
      )}
    </div>
  )
}