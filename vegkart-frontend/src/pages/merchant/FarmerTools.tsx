import { useState, useEffect } from 'react'
import type { CropPlan, CostAnalysis } from '../../types'

export const FarmerTools = () => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'crops'>('calculator')
  const [cropPlan, setCropPlan] = useState<Partial<CropPlan>>({
    cropName: '',
    sowingDate: '',
    expectedHarvestDate: '',
    costs: {
      seeds: 0,
      fertilizer: 0,
      labor: 0,
      water: 0,
      other: 0,
    },
    expectedYield: 0,
  })
  const [cropPlans, setCropPlans] = useState<CropPlan[]>([])
  const [analysis, setAnalysis] = useState<CostAnalysis | null>(null)

  useEffect(() => {
    // TODO: Load crop plans from API
    const mockPlans: CropPlan[] = [
      {
        _id: '1',
        merchantId: 'm1',
        cropName: 'Tomatoes',
        sowingDate: '2024-01-15',
        expectedHarvestDate: '2024-04-15',
        costs: {
          seeds: 5000,
          fertilizer: 8000,
          labor: 15000,
          water: 3000,
          other: 2000,
        },
        expectedYield: 500,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]
    setCropPlans(mockPlans)
  }, [])

  const calculateAnalysis = () => {
    const totalCost =
      cropPlan.costs!.seeds +
      cropPlan.costs!.fertilizer +
      cropPlan.costs!.labor +
      cropPlan.costs!.water +
      (cropPlan.costs!.other || 0)

    const costPerKg = cropPlan.expectedYield! > 0 ? totalCost / cropPlan.expectedYield! : 0
    const breakEvenPrice = costPerKg
    const expectedRevenue = cropPlan.expectedYield! * 60 // Assuming ₹60/kg selling price
    const expectedProfit = expectedRevenue - totalCost
    const profitMargin = expectedRevenue > 0 ? (expectedProfit / expectedRevenue) * 100 : 0

    setAnalysis({
      totalCost,
      costPerKg,
      breakEvenPrice,
      expectedRevenue,
      expectedProfit,
      profitMargin,
    })
  }

  const handleSaveCropPlan = () => {
    // TODO: Save to API
    const newPlan: CropPlan = {
      _id: Date.now().toString(),
      merchantId: 'current_merchant',
      ...cropPlan,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as CropPlan
    setCropPlans([...cropPlans, newPlan])
    alert('Crop plan saved!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Farmer Tools</h1>
          <p className="text-lg text-slate-600">Plan costs, estimate profits, and track crop lifecycle</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b-2 border-slate-200">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'calculator'
                ? 'text-emerald-600 border-b-2 border-emerald-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cost & Profit Calculator
          </button>
          <button
            onClick={() => setActiveTab('crops')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'crops'
                ? 'text-emerald-600 border-b-2 border-emerald-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Crop Lifecycle Tracking
          </button>
        </div>

        {activeTab === 'calculator' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Input Form */}
            <div className="rounded-xl border-2 border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Crop Cost Calculator</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Crop Name *</label>
                  <input
                    type="text"
                    value={cropPlan.cropName}
                    onChange={(e) => setCropPlan({ ...cropPlan, cropName: e.target.value })}
                    className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                    placeholder="e.g., Tomatoes"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sowing Date</label>
                    <input
                      type="date"
                      value={cropPlan.sowingDate}
                      onChange={(e) => setCropPlan({ ...cropPlan, sowingDate: e.target.value })}
                      className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Expected Harvest Date</label>
                    <input
                      type="date"
                      value={cropPlan.expectedHarvestDate}
                      onChange={(e) => setCropPlan({ ...cropPlan, expectedHarvestDate: e.target.value })}
                      className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Costs (₹)</label>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Seeds</label>
                      <input
                        type="number"
                        min="0"
                        value={cropPlan.costs!.seeds}
                        onChange={(e) =>
                          setCropPlan({
                            ...cropPlan,
                            costs: { ...cropPlan.costs!, seeds: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Fertilizer</label>
                      <input
                        type="number"
                        min="0"
                        value={cropPlan.costs!.fertilizer}
                        onChange={(e) =>
                          setCropPlan({
                            ...cropPlan,
                            costs: { ...cropPlan.costs!, fertilizer: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Labor</label>
                      <input
                        type="number"
                        min="0"
                        value={cropPlan.costs!.labor}
                        onChange={(e) =>
                          setCropPlan({
                            ...cropPlan,
                            costs: { ...cropPlan.costs!, labor: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Water</label>
                      <input
                        type="number"
                        min="0"
                        value={cropPlan.costs!.water}
                        onChange={(e) =>
                          setCropPlan({
                            ...cropPlan,
                            costs: { ...cropPlan.costs!, water: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Other Expenses</label>
                      <input
                        type="number"
                        min="0"
                        value={cropPlan.costs!.other || 0}
                        onChange={(e) =>
                          setCropPlan({
                            ...cropPlan,
                            costs: { ...cropPlan.costs!, other: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Expected Yield (kg) *</label>
                  <input
                    type="number"
                    min="0"
                    value={cropPlan.expectedYield}
                    onChange={(e) => setCropPlan({ ...cropPlan, expectedYield: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-lg border-2 border-slate-200 px-4 py-2 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={calculateAnalysis}
                    className="flex-1 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 shadow-md"
                  >
                    Calculate
                  </button>
                  <button
                    onClick={handleSaveCropPlan}
                    className="flex-1 rounded-lg border-2 border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-600 hover:bg-emerald-50"
                  >
                    Save Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="rounded-xl border-2 border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Cost Analysis</h2>
              {analysis ? (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-sm text-slate-600 mb-1">Total Cost</div>
                    <div className="text-2xl font-bold text-slate-900">₹{analysis.totalCost.toLocaleString()}</div>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <div className="text-sm text-emerald-700 mb-1">Cost per kg</div>
                    <div className="text-2xl font-bold text-emerald-600">₹{analysis.costPerKg.toFixed(2)}</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-sm text-blue-700 mb-1">Break-even Price</div>
                    <div className="text-2xl font-bold text-blue-600">₹{analysis.breakEvenPrice.toFixed(2)}/kg</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="text-sm text-purple-700 mb-1">Expected Revenue</div>
                    <div className="text-2xl font-bold text-purple-600">₹{analysis.expectedRevenue.toLocaleString()}</div>
                  </div>
                  <div className={`p-4 rounded-lg ${analysis.expectedProfit >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                    <div className={`text-sm mb-1 ${analysis.expectedProfit >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                      Expected Profit
                    </div>
                    <div className={`text-2xl font-bold ${analysis.expectedProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      ₹{analysis.expectedProfit.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-sm text-slate-600 mb-1">Profit Margin</div>
                    <div className={`text-2xl font-bold ${analysis.profitMargin >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {analysis.profitMargin.toFixed(1)}%
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <p>Enter crop details and click "Calculate" to see analysis</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border-2 border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Crop Lifecycle Tracking</h2>
            {cropPlans.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <p>No crop plans yet. Create one in the calculator tab.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cropPlans.map((plan) => {
                  const sowingDate = new Date(plan.sowingDate)
                  const harvestDate = plan.expectedHarvestDate ? new Date(plan.expectedHarvestDate) : null
                  const today = new Date()
                  const daysSinceSowing = Math.floor((today.getTime() - sowingDate.getTime()) / (1000 * 60 * 60 * 24))
                  const totalDays = harvestDate ? Math.floor((harvestDate.getTime() - sowingDate.getTime()) / (1000 * 60 * 60 * 24)) : 0
                  const progress = totalDays > 0 ? Math.min(100, (daysSinceSowing / totalDays) * 100) : 0

                  return (
                    <div key={plan._id} className="p-4 border-2 border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-slate-900">{plan.cropName}</h3>
                        <span className="text-xs text-slate-500">
                          Sowed: {sowingDate.toLocaleDateString()}
                        </span>
                      </div>
                      {harvestDate && (
                        <>
                          <div className="mb-2">
                            <div className="flex justify-between text-xs text-slate-600 mb-1">
                              <span>Progress</span>
                              <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <div
                                className="bg-emerald-600 h-2 rounded-full transition-all"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-xs text-slate-500">
                            Expected harvest: {harvestDate.toLocaleDateString()} ({totalDays} days)
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
