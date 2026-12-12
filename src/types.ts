export type Page =
  | 'home'
  | 'brands'
  | 'featured'
  | 'recommendations'
  | 'login'
  | 'register'
  | 'emailVerified'
  | 'warehousePending'
  | 'account'
  | 'warehouse'
  | 'orderDetail'
  | 'problemReport'
  | 'restrictedWarehouse'

export interface AppContext {
  navigate: (page: Page) => void
  isLoggedIn: boolean
  login: () => void
  logout: () => void
  hasUnpaidOrders: boolean
  selectedOrderId: string
  setSelectedOrderId: (id: string) => void
}

export interface Brand {
  id: string
  name: string
  nameJa: string
  category: string
  description: string
  color: string
}

export interface Product {
  id: string
  name: string
  brand: string
  description: string
  imageUrl: string
}

export interface Package {
  id: string
  trackingNumber: string
  receivedDate: string
  weight: number
  status: 'stored' | 'processing' | 'waitingInfo'
  productName: string
  category: string
  declaredValue: number
  origin: string
  store: string
}

export interface ForwardingOrder {
  id: string
  createdDate: string
  packageCount: number
  status: 'processing' | 'inTransit' | 'arrivedTW' | 'awaitingPayment' | 'paid' | 'delivering' | 'completed'
  paymentStatus: 'calculating' | 'awaiting' | 'paid' | 'failed' | 'processing'
  shippingFee: number | null
  recipient: string
  deliveryMethod: string
  paymentDeadline: string | null
  trackingStep: number
}

export interface NewsItem {
  id: string
  date: string
  title: string
  summary: string
  tag: string
  tagColor: string
}