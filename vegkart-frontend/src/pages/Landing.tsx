import { Link } from 'react-router-dom'

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100">
      {/* Hero Section with Background */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2316a34a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        
        <main className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-24">
          <section className="grid gap-8 sm:gap-12 md:grid-cols-2 md:items-center">
            <div className="space-y-6 sm:space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-emerald-700 shadow-sm">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="hidden xs:inline">Live prices · Real-time stock · No middlemen</span>
                <span className="xs:hidden">Live prices · Real-time stock</span>
              </span>
              
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                  Direct-from-farm
                  <span className="block text-emerald-600 mt-1 sm:mt-2">fresh vegetables</span>
                  <span className="block text-slate-700 text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-1 sm:mt-2">with real-time ordering</span>
                </h1>
                <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                  VegKart connects farmers and neighborhood vegetable merchants directly with customers.
                  Transparent pricing, live stock updates, flexible quantities, and digital tools that help farmers
                  plan costs and maximize profits.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/signup?role=customer"
                  className="group rounded-full bg-emerald-600 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:shadow-xl transition-all transform hover:scale-105 active:scale-95 text-center touch-manipulation"
                >
                  Start as customer
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link
                  to="/signup?role=merchant"
                  className="rounded-full border-2 border-slate-300 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-slate-800 hover:border-emerald-600 hover:text-emerald-600 transition-all text-center touch-manipulation"
                >
                  Start as farmer / merchant
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>No long forms. Create your account in under 2 minutes.</span>
              </p>

              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3 pt-2 sm:pt-4">
                <div className="rounded-2xl border border-emerald-100 bg-white/80 backdrop-blur p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-2 sm:mb-3">
                    <svg className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900">Real-time stock</div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Customers only see what&apos;s truly available. Farmers update stock instantly.
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-white/80 backdrop-blur p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-2 sm:mb-3">
                    <svg className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900">Flexible quantities</div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">Order by 100g, 250g, 500g, 1kg or custom weight.</p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-white/80 backdrop-blur p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-2 sm:mb-3">
                    <svg className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900">Farmer tools</div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Cost, profit and crop lifecycle tracking built into the dashboard.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative order-first md:order-last">
              <div className="rounded-2xl sm:rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/50 p-4 sm:p-6 shadow-2xl backdrop-blur-sm">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-emerald-700 mb-4 sm:mb-6 text-center">
                  Choose how you want to use VegKart
                </p>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  <Link
                    to="/signup?role=customer"
                    className="group flex flex-col items-start rounded-xl sm:rounded-2xl border-2 border-slate-200 bg-white p-4 sm:p-5 text-left transition-all hover:border-emerald-500 hover:bg-emerald-50 hover:shadow-lg touch-manipulation"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-emerald-200 transition-colors">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <span className="mb-1 text-xs font-medium text-emerald-700 uppercase tracking-wide">For Customers</span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">Order fresh vegetables</span>
                    <span className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Browse local inventory, build your basket, pay online or choose cash on delivery.
                    </span>
                  </Link>

                  <Link
                    to="/signup?role=merchant"
                    className="group flex flex-col items-start rounded-xl sm:rounded-2xl border-2 border-slate-200 bg-white p-4 sm:p-5 text-left transition-all hover:border-emerald-500 hover:bg-emerald-50 hover:shadow-lg touch-manipulation"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-emerald-200 transition-colors">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <span className="mb-1 text-xs font-medium text-emerald-700 uppercase tracking-wide">For Farmers / Merchants</span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">Manage your shop</span>
                    <span className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Add vegetables, set prices per unit, track orders and understand your crop economics.
                    </span>
                  </Link>
                </div>

                <div className="mt-4 sm:mt-6 grid gap-3 text-xs sm:text-sm text-slate-600 grid-cols-1 sm:grid-cols-2">
                  <div className="rounded-xl bg-white/80 p-3 sm:p-4 border border-emerald-100">
                    <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 flex items-center gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Example order flow
                    </div>
                    <ol className="mt-2 space-y-1.5 text-[10px] sm:text-xs">
                      <li className="flex items-center gap-2">
                        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-semibold flex-shrink-0">1</span>
                        Customer places order
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-semibold flex-shrink-0">2</span>
                        Merchant accepts & packs
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-semibold flex-shrink-0">3</span>
                        Out for delivery
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] sm:text-xs font-semibold flex-shrink-0">4</span>
                        Delivered / Cancelled
                      </li>
                    </ol>
                  </div>
                  <div className="rounded-xl bg-white/80 p-3 sm:p-4 border border-emerald-100">
                    <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 flex items-center gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      Farmer support
                    </div>
                    <p className="mt-2 text-[10px] sm:text-xs leading-relaxed">
                      Plan seed, fertilizer, labour and water costs. Estimate profit per crop and make data-driven
                      decisions season after season.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-slate-200 bg-white/80 backdrop-blur-sm mt-12 sm:mt-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:gap-4 px-4 py-4 sm:py-6 text-xs sm:text-sm text-slate-500 md:flex-row">
          <p className="text-center md:text-left">© {new Date().getFullYear()} VegKart. Built for fair, transparent vegetable markets.</p>
          <div className="flex gap-4 sm:gap-6">
            <button className="hover:text-emerald-600 transition-colors touch-manipulation">Privacy</button>
            <button className="hover:text-emerald-600 transition-colors touch-manipulation">Terms</button>
            <button className="hover:text-emerald-600 transition-colors touch-manipulation">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  )
}
