import type { AppContext } from '../types'
import { products } from '../mockData'

interface Props { ctx: AppContext }

const extraProducts = [
  {
    id: 'ep1',
    name: 'Dyson V15 Detect 無線吸塵器',
    brand: 'Dyson (Amazon Japan)',
    description: '雷射偵測灰塵技術，強勁吸力讓清潔無死角。日本版功能齊全，比台灣便宜近 3,000 元。',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format&q=80',
    tag: '家電',
  },
  {
    id: 'ep2',
    name: 'Shiseido ELIXIR 智慧化妝水',
    brand: 'COSME.NET',
    description: '資生堂明星產品，@cosme 多年金獎。日本境內售價比台灣 Duty Free 還優惠，值得囤貨。',
    imageUrl: 'https://images.unsplash.com/photo-1608611507529-9e94843ca341?w=600&h=600&fit=crop&auto=format&q=80',
    tag: '美妝',
  },
  {
    id: 'ep3',
    name: 'Comme des Garçons 限定錢包',
    brand: 'Zozotown',
    description: 'CDG 日本限定款，台灣百貨無法購入。ZOZOTOWN 平台獨家配色，每季限量發售。',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&auto=format&q=80',
    tag: '時裝配件',
  },
]

const categories = ['全部', '服飾', '電子產品', '美妝保養', '文具雜貨', '生活用品']

const allProducts = [
  ...products.map((p) => ({ ...p, tag: '編輯精選', isHot: false })),
  ...extraProducts.map((p) => ({ ...p, isHot: true })),
]

export default function FeaturedPage({ ctx }: Props) {
  return (
    <div className="min-h-screen bg-[#FFF8F5]">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1440px] px-8 py-10">
          <div className="mb-1 text-sm font-semibold uppercase tracking-widest text-green-500">精選推薦</div>
          <h1 className="text-3xl font-bold text-gray-900">熱門推薦</h1>
          <p className="mt-2 text-gray-500 max-w-xl">
            由橘子小舖編輯團隊親自精選，最受台灣買家喜愛的日本商品。
            每週更新，掌握最新日本購物情報。
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-8 py-10">
        {/* Highlight banner */}
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-green-100 mb-1">本週精選</div>
            <h2 className="text-xl font-bold">雙11購物節限時推薦</h2>
            <p className="text-green-100 text-sm mt-1">精選 20 件限時優惠商品，搭配集運省更多</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center rounded-xl bg-white/20 px-4 py-2">
              <div className="text-2xl font-bold">11</div>
              <div className="text-xs text-green-100">天</div>
            </div>
            <div className="text-center rounded-xl bg-white/20 px-4 py-2">
              <div className="text-2xl font-bold">23</div>
              <div className="text-xs text-green-100">小時</div>
            </div>
            <div className="text-center rounded-xl bg-white/20 px-4 py-2">
              <div className="text-2xl font-bold">45</div>
              <div className="text-xs text-green-100">分鐘</div>
            </div>
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-8 flex gap-2 flex-wrap">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                i === 0
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editor picks label */}
        <div className="mb-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-100" />
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">編輯精選 · 共 {allProducts.length} 件</span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-3 gap-6">
          {allProducts.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5">
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-orange-600 shadow-sm backdrop-blur-sm">
                    {product.brand}
                  </span>
                  {product.isHot && (
                    <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                      🔥 熱門
                    </span>
                  )}
                </div>
                <div className="absolute top-3 right-3 rounded-full bg-green-500 px-2 py-0.5 text-xs font-semibold text-white">
                  {'tag' in product ? product.tag : '編輯精選'}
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

        {/* Load more */}
        <div className="mt-10 text-center">
          <button className="rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-green-300 hover:text-green-600">
            載入更多推薦
          </button>
        </div>
      </div>
    </div>
  )
}