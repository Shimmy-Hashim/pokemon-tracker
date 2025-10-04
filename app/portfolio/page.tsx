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

export default function PortfolioPage() {
  const { currentItems, deleteItem } = useCollection()
  const [editingItem, setEditingItem] = useState<CollectionItem | null>(null)
  const [sellingItem, setSellingItem] = useState<CollectionItem | null>(null)
  const [deletingItem, setDeletingItem] = useState<CollectionItem | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return currentItems

    const query = searchQuery.toLowerCase()
    return currentItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.gradingCompany?.toLowerCase().includes(query) ||
        item.grade?.toString().includes(query) ||
        item.remarks?.toLowerCase().includes(query),
    )
  }, [currentItems, searchQuery])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Current Portfolio</h2>
          <p className="text-muted-foreground mt-1">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"} in collection
            {searchQuery && ` (filtered from ${currentItems.length})`}
          </p>
        </div>
        <AddItemDialog />
      </div>

      <div className="flex gap-3">
        <Input
          placeholder="Search by card name, company, grade, or remarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md"
        />
      </div>

      {filteredItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">
              {currentItems.length === 0 ? "No items in your portfolio yet" : "No items match your search"}
            </p>
            {currentItems.length === 0 && <AddItemDialog />}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredItems.map((item) => {
            const profitLoss = item.currentMarketValue - item.purchasePrice
            const profitLossPercent = (profitLoss / item.purchasePrice) * 100
            const purchaseQuality = getPurchaseQuality(item.purchasePrice, item.currentMarketValue)

            return (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{item.name}</CardTitle>
                        <Badge variant="outline" className="capitalize">
                          {item.type}
                        </Badge>
                        {item.type === "slab" && item.gradingCompany && (
                          <Badge variant="secondary">
                            {item.gradingCompany} {item.grade}
                          </Badge>
                        )}
                        <Badge className={purchaseQuality.color}>{purchaseQuality.label}</Badge>
                      </div>
                      <CardDescription>Purchased on {formatDate(item.datePurchased)}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="outline" onClick={() => setEditingItem(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => setSellingItem(item)}>
                        <DollarSign className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" onClick={() => setDeletingItem(item)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Purchase Price</p>
                      <p className="text-lg font-semibold">${item.purchasePrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Market When Bought</p>
                      <p className="text-lg font-semibold">${item.marketPriceWhenBought.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Market Price</p>
                      <p className="text-lg font-semibold">${item.currentMarketValue.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Profit/Loss</p>
                      <p className={`text-lg font-semibold ${profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        ${profitLoss.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Return</p>
                      <p className={`text-lg font-semibold ${profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {profitLossPercent >= 0 ? "+" : ""}
                        {profitLossPercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                  {item.remarks && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">Remarks</p>
                      <p className="text-sm mt-1">{item.remarks}</p>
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
