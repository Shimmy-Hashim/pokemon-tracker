"use client"

import { useCollection } from "@/lib/collection-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useMemo } from "react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { formatDate } from "@/lib/utils"

type FilterType = "total" | "slab" | "sealed"
type SortType = "date-asc" | "date-desc" | "value-asc" | "value-desc" | "profit-asc" | "profit-desc"

export default function DashboardPage() {
  const { currentItems } = useCollection()
  const [filter, setFilter] = useState<FilterType>("total")
  const [sortBy, setSortBy] = useState<SortType>("date-desc")

  // Calculate portfolio metrics
  const metrics = useMemo(() => {
    const filteredItems = currentItems.filter((item) => filter === "total" || item.type === filter)

    const totalInvested = filteredItems.reduce((sum, item) => sum + item.purchasePrice, 0)
    const currentValue = filteredItems.reduce((sum, item) => sum + item.currentMarketValue, 0)
    const profitLoss = currentValue - totalInvested
    const profitLossPercentage = totalInvested > 0 ? (profitLoss / totalInvested) * 100 : 0

    return {
      totalInvested,
      currentValue,
      profitLoss,
      profitLossPercentage,
      itemCount: filteredItems.length,
    }
  }, [currentItems, filter])

  const chartData = useMemo(() => {
    const filteredItems = currentItems.filter((item) => filter === "total" || item.type === filter)

    if (filteredItems.length === 0) {
      return []
    }

    // Sort items by purchase date
    const sortedItems = [...filteredItems].sort(
      (a, b) => new Date(a.datePurchased).getTime() - new Date(b.datePurchased).getTime(),
    )

    // Group items by date and create cumulative data points
    const dateMap = new Map<string, { invested: number; currentValue: number }>()
    let cumulativeInvested = 0
    let cumulativeCurrentValue = 0

    sortedItems.forEach((item) => {
      const dateKey = formatDate(item.datePurchased)

      cumulativeInvested += item.purchasePrice
      cumulativeCurrentValue += item.currentMarketValue

      // If this date already exists, update it with the latest cumulative values
      // Otherwise, create a new entry
      dateMap.set(dateKey, {
        invested: cumulativeInvested,
        currentValue: cumulativeCurrentValue,
      })
    })

    // Convert map to array for chart
    const data = Array.from(dateMap.entries()).map(([date, values]) => ({
      date,
      invested: values.invested,
      currentValue: values.currentValue,
    }))

    return data
  }, [currentItems, filter])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
        <div className="flex gap-2 items-center">
          <div className="flex gap-2">
            <Button variant={filter === "total" ? "default" : "outline"} onClick={() => setFilter("total")} size="sm">
              Total
            </Button>
            <Button variant={filter === "slab" ? "default" : "outline"} onClick={() => setFilter("slab")} size="sm">
              Slabs Only
            </Button>
            <Button variant={filter === "sealed" ? "default" : "outline"} onClick={() => setFilter("sealed")} size="sm">
              Sealed Only
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Items</CardDescription>
            <CardTitle className="text-3xl">{metrics.itemCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Invested</CardDescription>
            <CardTitle className="text-3xl">${metrics.totalInvested.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Market Price</CardDescription>
            <CardTitle className="text-3xl">${metrics.currentValue.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Profit/Loss</CardDescription>
            <CardTitle className={`text-3xl ${metrics.profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${metrics.profitLoss.toLocaleString()}
            </CardTitle>
            <p className={`text-sm ${metrics.profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {metrics.profitLossPercentage >= 0 ? "+" : ""}
              {metrics.profitLossPercentage.toFixed(2)}%
            </p>
          </CardHeader>
        </Card>
      </div>

      {/* Portfolio Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Value Over Time</CardTitle>
          <CardDescription>
            Track your investment performance (
            {filter === "total" ? "All Items" : filter === "slab" ? "Slabs Only" : "Sealed Products Only"})
          </CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                  formatter={(value: number, name: string) => [`$${value.toLocaleString()}`, name]}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Line
                  type="monotone"
                  dataKey="invested"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Amount Invested"
                />
                <Line
                  type="monotone"
                  dataKey="currentValue"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: "#10b981", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Current Market Price"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
              No data available. Add items to your portfolio to see the chart.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
