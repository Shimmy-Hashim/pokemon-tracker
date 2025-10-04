"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCollection } from "@/lib/collection-context"
import type { CollectionItem } from "@/lib/types"

interface SellItemDialogProps {
  item: CollectionItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SellItemDialog({ item, open, onOpenChange }: SellItemDialogProps) {
  const { sellItem } = useCollection()
  const [dateSold, setDateSold] = useState(new Date().toISOString().split("T")[0])
  const [soldPrice, setSoldPrice] = useState(item.currentMarketValue)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sellItem(item.id, dateSold, soldPrice)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mark as Sold</DialogTitle>
          <DialogDescription>Record the sale of {item.name}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dateSold">Date Sold</Label>
            <Input id="dateSold" type="date" value={dateSold} onChange={(e) => setDateSold(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="soldPrice">Sold Price ($)</Label>
            <Input
              id="soldPrice"
              type="number"
              min="0"
              step="0.01"
              value={soldPrice}
              onChange={(e) => setSoldPrice(Number(e.target.value))}
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Confirm Sale</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
