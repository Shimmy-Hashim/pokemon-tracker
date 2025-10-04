"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useCollection } from "@/lib/collection-context"
import type { CollectionItem, GradingCompany, ItemType } from "@/lib/types"

interface EditItemDialogProps {
  item: CollectionItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditItemDialog({ item, open, onOpenChange }: EditItemDialogProps) {
  const { updateItem } = useCollection()
  const [formData, setFormData] = useState<CollectionItem>(item)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateItem(item.id, formData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Item</DialogTitle>
          <DialogDescription>Update item details</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-type">Item Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as ItemType })}
              >
                <SelectTrigger id="edit-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slab">Graded Slab</SelectItem>
                  <SelectItem value="sealed">Sealed Product</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-datePurchased">Date Purchased</Label>
              <Input
                id="edit-datePurchased"
                type="date"
                value={formData.datePurchased}
                onChange={(e) => setFormData({ ...formData, datePurchased: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-name">Card/Product Name</Label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {formData.type === "slab" && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-gradingCompany">Grading Company</Label>
                <Select
                  value={formData.gradingCompany}
                  onValueChange={(value) => setFormData({ ...formData, gradingCompany: value as GradingCompany })}
                >
                  <SelectTrigger id="edit-gradingCompany">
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
                <Label htmlFor="edit-grade">Grade</Label>
                <Input
                  id="edit-grade"
                  type="number"
                  min="1"
                  max="10"
                  step="0.5"
                  value={formData.grade || ""}
                  onChange={(e) => setFormData({ ...formData, grade: Number(e.target.value) })}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="edit-purchasePrice">Purchase Price ($)</Label>
              </div>
              <div>
                <Label htmlFor="edit-marketPriceWhenBought">Market Price When Bought ($)</Label>
              </div>
              <div>
                <Label htmlFor="edit-currentMarketValue">Current Market Price ($)</Label>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Input
                id="edit-purchasePrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                required
              />
              <Input
                id="edit-marketPriceWhenBought"
                type="number"
                min="0"
                step="0.01"
                value={formData.marketPriceWhenBought}
                onChange={(e) => setFormData({ ...formData, marketPriceWhenBought: Number(e.target.value) })}
                required
              />
              <Input
                id="edit-currentMarketValue"
                type="number"
                min="0"
                step="0.01"
                value={formData.currentMarketValue}
                onChange={(e) => setFormData({ ...formData, currentMarketValue: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-remarks">Remarks</Label>
            <Textarea
              id="edit-remarks"
              value={formData.remarks || ""}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
