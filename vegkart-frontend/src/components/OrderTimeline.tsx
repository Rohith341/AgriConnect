import type { OrderStatus } from '../types'

interface OrderTimelineProps {
  currentStatus: OrderStatus
}

const statusSteps: { status: OrderStatus; label: string; icon: string }[] = [
  { status: 'PLACED', label: 'Order Placed', icon: '📦' },
  { status: 'ACCEPTED', label: 'Accepted', icon: '✓' },
  { status: 'PACKED', label: 'Packed', icon: '📋' },
  { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: '🚚' },
  { status: 'DELIVERED', label: 'Delivered', icon: '✅' },
]

export const OrderTimeline = ({ currentStatus }: OrderTimelineProps) => {
  const currentIndex = statusSteps.findIndex((s) => s.status === currentStatus)
  const cancelled = currentStatus === 'CANCELLED'

  if (cancelled) {
    return (
      <div className="flex items-center justify-center py-6 sm:py-8">
        <div className="text-center">
          <div className="text-3xl sm:text-4xl mb-2">❌</div>
          <div className="text-base sm:text-lg font-semibold text-red-600">Order Cancelled</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Mobile: Vertical Timeline */}
      <div className="sm:hidden">
        <div className="relative pl-12">
          {/* Vertical line */}
          <div className="absolute left-4 top-4 bottom-0 w-0.5 bg-slate-200"></div>
          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentIndex
            const isCurrent = index === currentIndex

            return (
              <div key={step.status} className="relative flex items-start mb-8 last:mb-0">
                {/* Circle indicator */}
                <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center text-sm z-10 ${
                  isCompleted
                    ? isCurrent
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-200'
                      : 'bg-emerald-600 text-white'
                    : 'bg-white border-2 border-slate-300 text-slate-400'
                }`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <div className="ml-8 flex-1 pt-1">
                  <div className={`text-sm font-medium ${
                    isCurrent ? 'text-emerald-600 font-semibold' : 
                    isCompleted ? 'text-slate-900' : 'text-slate-400'
                  }`}>
                    {step.label}
                  </div>
                  {isCurrent && (
                    <div className="text-xs text-emerald-600 mt-1">Current status</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Desktop: Horizontal Timeline */}
      <div className="hidden sm:block">
        <div className="flex items-center justify-between">
          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentIndex
            const isCurrent = index === currentIndex

            return (
              <div key={step.status} className="flex-1 flex flex-col items-center">
                <div className="relative w-full">
                  <div className={`h-1 w-full ${
                    isCompleted ? 'bg-emerald-600' : 'bg-slate-200'
                  }`}></div>
                  <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                    isCompleted
                      ? isCurrent
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-200'
                        : 'bg-emerald-600 text-white'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}>
                    {step.icon}
                  </div>
                </div>
                <div className={`mt-4 text-center ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                  <div className={`text-sm font-medium ${isCurrent ? 'text-emerald-600 font-semibold' : ''}`}>
                    {step.label}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
