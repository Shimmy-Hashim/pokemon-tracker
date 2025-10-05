"use client"

import { useCollection } from "@/lib/collection-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { EditSoldItemDialog } from "@/components/edit-sold-item-dialog"
import { useState, useMemo } from "react"
import type { SoldItem } from "@/lib/types"
import { Pencil, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

type FilterType = "all" | "slab" | "sealed"
type SortType = "date-desc" | "date-asc" | "profit-desc" | "profit-asc" | "return-desc" | "return-asc"

export default function SoldPage() {
  const { soldItems, deleteSoldItem } = useCollection()
  const [editingItem, setEditingItem] = useState<SoldItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<SoldItem | null>(null)
  const [filter, setFilter] = useState<FilterType>("all")
  const [sortBy, setSortBy] = useState<SortType>("date-desc")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAndSortedItems = useMemo(() => {
    let items = [...soldItems]

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.gradingCompany?.toLowerCase().includes(query) ||
          item.grade?.toString().includes(query) ||
          item.remarks?.toLowerCase().includes(query),
      )
    }

    // Apply filter
    if (filter !== "all") {
      items = items.filter((item) => item.type === filter)
    }

    // Apply sort
    items.sort((a, b) => {
      const profitA = a.soldPrice - a.purchasePrice
      const profitB = b.soldPrice - b.purchasePrice
      const returnA = (profitA / a.purchasePrice) * 100
      const returnB = (profitB / b.purchasePrice) * 100

      switch (sortBy) {
        case "date-desc":
          return new Date(b.dateSold).getTime() - new Date(a.dateSold).getTime()
        case "date-asc":
          return new Date(a.dateSold).getTime() - new Date(b.dateSold).getTime()
        case "profit-desc":
          return profitB - profitA
        case "profit-asc":
          return profitA - profitB
        case "return-desc":
          return returnB - returnA
        case "return-asc":
          return returnA - returnB
        default:
          return 0
      }
    })

    return items
  }, [soldItems, filter, sortBy, searchQuery])

  // Calculate total statistics
  const totalInvested = soldItems.reduce((sum, item) => sum + item.purchasePrice, 0)
  const totalRevenue = soldItems.reduce((sum, item) => sum + item.soldPrice, 0)
  const totalProfit = totalRevenue - totalInvested
  const totalProfitPercent = totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0

  const getPurchaseQuality = (purchasePrice: number, currentMarketPrice: number) => {
    const diff = ((purchasePrice - currentMarketPrice) / currentMarketPrice) * 100
    if (diff <= -10) return { label: "Great Deal", color: "bg-green-500" }
    if (diff <= 0) return { label: "Good", color: "bg-blue-500" }
    if (diff <= 10) return { label: "Fair", color: "bg-yellow-500" }
    return { label: "Overpaid", color: "bg-red-500" }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Sold Items</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {filteredAndSortedItems.length} {filteredAndSortedItems.length === 1 ? "item" : "items"} sold
            {(searchQuery || filter !== "all") && ` (filtered from ${soldItems.length})`}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <Input
          placeholder="Search by card name, company, grade, or remarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full"
        />

        <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortType)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date-desc">Date (Newest)</SelectItem>
            <SelectItem value="date-asc">Date (Oldest)</SelectItem>
            <SelectItem value="profit-desc">Profit (High to Low)</SelectItem>
            <SelectItem value="profit-asc">Profit (Low to High)</SelectItem>
            <SelectItem value="return-desc">Return % (High to Low)</SelectItem>
            <SelectItem value="return-asc">Return % (Low to High)</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Filter by Type:</span>
          <div className="flex gap-2">
            <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">
              All
            </Button>
            <Button variant={filter === "slab" ? "default" : "outline"} onClick={() => setFilter("slab")} size="sm">
              Slab
            </Button>
            <Button variant={filter === "sealed" ? "default" : "outline"} onClick={() => setFilter("sealed")} size="sm">
              Sealed
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Statistics */}
      {soldItems.length > 0 && (
        <div className="grid gap-3 grid-cols-2">
          <Card>
            <CardHeader className="pb-2 pt-3">
              <CardDescription className="text-xs">Total Invested</CardDescription>
              <CardTitle className="text-lg">${totalInvested.toLocaleString()}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2 pt-3">
              <CardDescription className="text-xs">Total Revenue</CardDescription>
              <CardTitle className="text-lg">${totalRevenue.toLocaleString()}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2 pt-3">
              <CardDescription className="text-xs">Total Profit</CardDescription>
              <CardTitle className={`text-lg ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                ${Math.abs(totalProfit).toLocaleString()}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2 pt-3">
              <CardDescription className="text-xs">ROI</CardDescription>
              <CardTitle className={`text-lg ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {totalProfitPercent >= 0 ? "+" : ""}
                {totalProfitPercent.toFixed(2)}%
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      {filteredAndSortedItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground text-center text-sm">
              {soldItems.length === 0 ? "No sold items yet" : "No items match the current filter"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAndSortedItems.map((item) => {
            const profitLoss = item.soldPrice - item.purchasePrice
            const profitLossPercent = (profitLoss / item.purchasePrice) + 100
            const purchaseQuality = getPurchaseQuality(item.purchasePrice, item.currentMarketValue)
            const holdingPeriod = Math.floor(
              (new Date(item.dateSold).getTime() - new Date(item.datePurchased).getTime()) / (1000 * 60 * 60 * 24),
            )

            return (
              <Card key={item.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg mb-2 break-words">{item.name}</CardTitle>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <Badge variant="outline" className="capitalize text-xs">
                          {item.type}
                        </Badge>
                        {item.type === "slab" && item.gradingCompany && (
                          <Badge variant="secondary" className="text-xs">
                            {item.gradingCompany} {item.grade}
                          </Badge>
                        )}
                        <Badge className={`${purchaseQuality.color} text-xs`}>{purchaseQuality.label}</Badge>
                      </div>
                      <CardDescription className="text-xs">
                        Purchased {formatDate(item.datePurchased)} • Sold {formatDate(item.dateSold)} • Held {holdingPeriod}d
                      </CardDescription>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <Button size="icon" variant="outline" onClick={() => setEditingItem(item)} className="h-8 w-8">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => setDeletingItem(item)} className="h-8 w-8">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Purchase Price</p>
                      <p className="text-base font-semibold">${item.purchasePrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Market When Bought</p>
                      <p className="text-base font-semibold">${item.marketPriceWhenBought.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Sold Price</p>
                      <p className="text-base font-semibold">${item.soldPrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Profit/Loss</p>
                      <p className={`text-base font-semibold ${profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        ${Math.abs(profitLoss).toLocaleString()}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-muted-foreground mb-1">Return</p>
                      <p className={`text-lg font-semibold ${profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {profitLossPercent >= 0 ? "+" : ""}
                        {profitLossPercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                  {item.remarks && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-1">Remarks</p>
                      <p className="text-sm">{item.remarks}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {editingItem && (
        <EditSoldItemDialog
          item={editingItem}
          open={!!editingItem}
          onOpenChange={(open) => !open && setEditingItem(null)}
        />
      )}

      <AlertDialog open={!!deletingItem} onOpenChange={(open) => !open && setDeletingItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Sold Item</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {deletingItem?.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deletingItem) {
                  deleteSoldItem(deletingItem.id)
                  setDeletingItem(null)
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

