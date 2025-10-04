"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useCollection } from "@/lib/collection-context"
import type { CollectionItem, GradingCompany, ItemType } from "@/lib/types"
import { Plus } from "lucide-react"

export function AddItemDialog() {
  const { addItem } = useCollection()
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<Partial<CollectionItem>>({
    type: "slab",
    datePurchased: new Date().toISOString().split("T")[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newItem: CollectionItem = {
      id: crypto.randomUUID(),
      type: formData.type as ItemType,
      name: formData.name || "",
      datePurchased: formData.datePurchased || "",
      purchasePrice: Number(formData.purchasePrice) || 0,
      marketPriceWhenBought: Number(formData.marketPriceWhenBought) || 0,
      currentMarketValue: Number(formData.currentMarketValue) || 0,
      gradingCompany: formData.gradingCompany,
      grade: formData.grade ? Number(formData.grade) : undefined,
      remarks: formData.remarks,
    }

    addItem(newItem)
    setOpen(false)
    setFormData({
      type: "slab",
      datePurchased: new Date().toISOString().split("T")[0],
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
          <DialogDescription>Add a new item to your collection</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Item Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as ItemType })}
              >
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slab">Graded Slab</SelectItem>
                  <SelectItem value="sealed">Sealed Product</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="datePurchased">Date Purchased</Label>
              <Input
                id="datePurchased"
                type="date"
                value={formData.datePurchased}
                onChange={(e) => setFormData({ ...formData, datePurchased: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Card/Product Name</Label>
            <Input
              id="name"
              value={formData.name || ""}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Charizard VMAX, Booster Box"
              required
            />
          </div>

          {formData.type === "slab" && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gradingCompany">Grading Company</Label>
                <Select
                  value={formData.gradingCompany}
                  onValueChange={(value) => setFormData({ ...formData, gradingCompany: value as GradingCompany })}
                >
                  <SelectTrigger id="gradingCompany">
                    <SelectValue placeholder="Select company" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PSA">PSA</SelectItem>
                    <SelectItem value="BGS">BGS</SelectItem>
                    <SelectItem value="CGC">CGC</SelectItem>
                    <SelectItem value="ACE">ACE</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade">Grade</Label>
                <Input
                  id="grade"
                  type="number"
                  min="1"
                  max="10"
                  step="0.5"
                  value={formData.grade || ""}
                  onChange={(e) => setFormData({ ...formData, grade: Number(e.target.value) })}
                  placeholder="e.g., 10"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="purchasePrice">Purchase Price ($)</Label>
              </div>
              <div>
                <Label htmlFor="marketPriceWhenBought">Market Price When Bought ($)</Label>
              </div>
              <div>
                <Label htmlFor="currentMarketValue">Current Market Price ($)</Label>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Input
                id="purchasePrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.purchasePrice || ""}
                onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                required
              />
              <Input
                id="marketPriceWhenBought"
                type="number"
                min="0"
                step="0.01"
                value={formData.marketPriceWhenBought || ""}
                onChange={(e) => setFormData({ ...formData, marketPriceWhenBought: Number(e.target.value) })}
                required
              />
              <Input
                id="currentMarketValue"
                type="number"
                min="0"
                step="0.01"
                value={formData.currentMarketValue || ""}
                onChange={(e) => setFormData({ ...formData, currentMarketValue: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              value={formData.remarks || ""}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder="Any additional notes..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Item</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
