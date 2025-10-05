"use client"

import { AlertDialogContent } from "@/components/ui/alert-dialog"

import { AlertDialogAction } from "@/components/ui/alert-dialog"
import { AlertDialogCancel } from "@/components/ui/alert-dialog"
import { AlertDialogFooter } from "@/components/ui/alert-dialog"
import { AlertDialogDescription } from "@/components/ui/alert-dialog"
import { AlertDialogTitle } from "@/components/ui/alert-dialog"
import { AlertDialogHeader } from "@/components/ui/alert-dialog"
import { AlertDialog, AlertDialogPortal, AlertDialogOverlay } from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { useCollection } from "@/lib/collection-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddItemDialog } from "@/components/add-item-dialog"
import { EditItemDialog } from "@/components/edit-item-dialog"
import { SellItemDialog } from "@/components/sell-item-dialog"
import { useState, useMemo } from "react"
import type { CollectionItem } from "@/lib/types"
import { Pencil, Trash2, DollarSign } from "lucide-react"
import { formatDate } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type FilterType = "all" | "slab" | "sealed"
type SortType = "date-desc" | "date-asc" | "price-desc" | "price-asc" | "name-asc" | "name-desc" | "profit-desc" | "profit-asc"

export default function PortfolioPage() {
  const { currentItems, deleteItem } = useCollection()
  const [editingItem, setEditingItem] = useState<CollectionItem | null>(null)
  const [sellingItem, setSellingItem] = useState<CollectionItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<CollectionItem | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<SortType>("date-desc")
  const [filter, setFilter] = useState<FilterType>("all")

  const filteredAndSortedItems = useMemo(() => {
    let items = [...currentItems]

    // Search filter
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

    // Type filter
    if (filter !== "all") {
      items = items.filter((item) => item.type === filter)
    }

    // Sort
    items.sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return new Date(b.datePurchased).getTime() - new Date(a.datePurchased).getTime()
        case "date-asc":
          return new Date(a.datePurchased).getTime() - new Date(b.datePurchased).getTime()
        case "price-desc":
          return b.purchasePrice - a.purchasePrice
        case "price-asc":
          return a.purchasePrice - b.purchasePrice
        case "name-asc":
          return a.name.localeCompare(b.name)
        case "name-desc":
          return b.name.localeCompare(a.name)
        case "profit-desc":
          return (b.currentMarketValue - b.purchasePrice) - (a.currentMarketValue - a.purchasePrice)
        case "profit-asc":
          return (a.currentMarketValue - a.purchasePrice) - (b.currentMarketValue - b.purchasePrice)
        default:
          return 0
      }
    })

    return items
  }, [currentItems, searchQuery, sortBy, filter])

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Current Portfolio</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {filteredAndSortedItems.length} {filteredAndSortedItems.length === 1 ? "item" : "items"} in collection
            {(searchQuery || filter !== "all") && ` (filtered from ${currentItems.length})`}
          </p>
        </div>
        <div className="w-full sm:w-auto">
          <AddItemDialog />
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
            <SelectItem value="price-desc">Purchase Price (High to Low)</SelectItem>
            <SelectItem value="price-asc">Purchase Price (Low to High)</SelectItem>
            <SelectItem value="profit-desc">Profit (High to Low)</SelectItem>
            <SelectItem value="profit-asc">Profit (Low to High)</SelectItem>
            <SelectItem value="name-asc">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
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

      {filteredAndSortedItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4 text-center text-sm">
              {currentItems.length === 0 ? "No items in your portfolio yet" : "No items match your search or filter"}
            </p>
            {currentItems.length === 0 && <AddItemDialog />}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAndSortedItems.map((item) => {
            const profitLoss = item.currentMarketValue - item.purchasePrice
            const profitLossPercent = (profitLoss / item.purchasePrice) * 100
            const purchaseQuality = getPurchaseQuality(item.purchasePrice, item.currentMarketValue)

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
                      <CardDescription className="text-xs">Purchased on {formatDate(item.datePurchased)}</CardDescription>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <Button size="icon" variant="outline" onClick={() => setEditingItem(item)} className="h-8 w-8">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => setSellingItem(item)} className="h-8 w-8">
                        <DollarSign className="h-3.5 w-3.5" />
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
                      <p className="text-xs text-muted-foreground mb-1">Current Market Price</p>
                      <p className="text-base font-semibold">${item.currentMarketValue.toLocaleString()}</p>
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
        <EditItemDialog
          item={editingItem}
          open={!!editingItem}
          onOpenChange={(open) => !open && setEditingItem(null)}
        />
      )}

      {sellingItem && (
        <SellItemDialog
          item={sellingItem}
          open={!!sellingItem}
          onOpenChange={(open) => !open && setSellingItem(null)}
        />
      )}

      <AlertDialog open={!!deletingItem} onOpenChange={(open) => !open && setDeletingItem(null)}>
        <AlertDialogPortal>
          <AlertDialogOverlay />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Item</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete {deletingItem?.name}? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (deletingItem) {
                    deleteItem(deletingItem.id)
                    setDeletingItem(null)
                  }
                }}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogPortal>
      </AlertDialog>
    </div>
  )
}

function getPurchaseQuality(purchasePrice: number, currentMarketPrice: number) {
  const diff = ((purchasePrice - currentMarketPrice) / currentMarketPrice) * 100
  if (diff <= -10) return { label: "Great Deal", color: "bg-green-500" }
  if (diff <= 0) return { label: "Good", color: "bg-blue-500" }
  if (diff <= 10) return { label: "Fair", color: "bg-yellow-500" }
  return { label: "Overpaid", color: "bg-red-500" }
}
