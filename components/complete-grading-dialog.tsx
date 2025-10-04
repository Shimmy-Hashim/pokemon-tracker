"use client"

import type React from "react"

import { useState } from "react"
import { useCollection } from "@/lib/collection-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { GradingItem } from "@/lib/types"

interface CompleteGradingDialogProps {
  item: GradingItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CompleteGradingDialog({ item, open, onOpenChange }: CompleteGradingDialogProps) {
  const { completeGrading } = useCollection()
  const [grade, setGrade] = useState("")
  const [purchasePrice, setPurchasePrice] = useState("")
  const [marketPriceWhenBought, setMarketPriceWhenBought] = useState("")
  const [currentMarketValue, setCurrentMarketValue] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    completeGrading(
      item.id,
      Number.parseFloat(grade),
      Number.parseFloat(purchasePrice) || 0,
      Number.parseFloat(marketPriceWhenBought) || 0,
      Number.parseFloat(currentMarketValue) || 0,
    )

    setGrade("")
    setPurchasePrice("")
    setMarketPriceWhenBought("")
    setCurrentMarketValue("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Complete Grading</DialogTitle>
          <DialogDescription>
            Add the grade and pricing information. This will move the card to your Current Portfolio.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cardName">Card Name</Label>
              <Input id="cardName" value={item.name} disabled />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade">Grade Received</Label>
              <Input
                id="grade"
                type="number"
                step="0.5"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="e.g., 10, 9.5, 9"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="purchasePrice">Purchase Price ($)</Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  step="0.01"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marketPriceWhenBought">Market Price When Bought ($)</Label>
                <Input
                  id="marketPriceWhenBought"
                  type="number"
                  step="0.01"
                  value={marketPriceWhenBought}
                  onChange={(e) => setMarketPriceWhenBought(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentMarketValue">Current Market Price ($)</Label>
                <Input
                  id="currentMarketValue"
                  type="number"
                  step="0.01"
                  value={currentMarketValue}
                  onChange={(e) => setCurrentMarketValue(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Complete & Add to Portfolio</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
