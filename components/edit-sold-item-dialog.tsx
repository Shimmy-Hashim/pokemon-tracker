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
import type { SoldItem, GradingCompany, ItemType } from "@/lib/types"

interface EditSoldItemDialogProps {
  item: SoldItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditSoldItemDialog({ item, open, onOpenChange }: EditSoldItemDialogProps) {
  const { updateSoldItem } = useCollection()
  const [formData, setFormData] = useState<SoldItem>(item)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateSoldItem(item.id, formData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Sold Item</DialogTitle>
          <DialogDescription>Update sold item details</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-sold-type">Item Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value as ItemType })}
              >
                <SelectTrigger id="edit-sold-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slab">Graded Slab</SelectItem>
                  <SelectItem value="sealed">Sealed Product</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-sold-datePurchased">Date Purchased</Label>
              <Input
                id="edit-sold-datePurchased"
                type="date"
                value={formData.datePurchased}
                onChange={(e) => setFormData({ ...formData, datePurchased: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-sold-name">Card/Product Name</Label>
            <Input
              id="edit-sold-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {formData.type === "slab" && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-sold-gradingCompany">Grading Company</Label>
                <Select
                  value={formData.gradingCompany}
                  onValueChange={(value) => setFormData({ ...formData, gradingCompany: value as GradingCompany })}
                >
                  <SelectTrigger id="edit-sold-gradingCompany">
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
                <Label htmlFor="edit-sold-grade">Grade</Label>
                <Input
                  id="edit-sold-grade"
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-sold-purchasePrice">Purchase Price ($)</Label>
              <Input
                id="edit-sold-purchasePrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-sold-marketPriceWhenBought">Market Price When Bought ($)</Label>
              <Input
                id="edit-sold-marketPriceWhenBought"
                type="number"
                min="0"
                step="0.01"
                value={formData.marketPriceWhenBought}
                onChange={(e) => setFormData({ ...formData, marketPriceWhenBought: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-sold-dateSold">Date Sold</Label>
              <Input
                id="edit-sold-dateSold"
                type="date"
                value={formData.dateSold}
                onChange={(e) => setFormData({ ...formData, dateSold: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-sold-soldPrice">Sold Price ($)</Label>
              <Input
                id="edit-sold-soldPrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.soldPrice}
                onChange={(e) => setFormData({ ...formData, soldPrice: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-sold-remarks">Remarks</Label>
            <Textarea
              id="edit-sold-remarks"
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
