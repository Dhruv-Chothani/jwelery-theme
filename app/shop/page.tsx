import { Suspense } from 'react'
import ShopContent from '@/components/shop-content'

function ShopLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="animate-pulse">
        <div className="h-32 bg-muted" />
        <div className="max-w-7xl mx-auto p-8">
          <div className="h-8 bg-muted rounded w-1/4 mb-4" />
          <div className="grid grid-cols-4 gap-8">
            <div className="h-96 bg-muted rounded" />
            <div className="col-span-3 grid grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-muted rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopLoading />}>
      <ShopContent />
    </Suspense>
  )
}
