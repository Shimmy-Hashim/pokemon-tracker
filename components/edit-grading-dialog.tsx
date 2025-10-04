"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useCollection } from "@/lib/collection-context"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { GradingItem, GradingCompany } from "@/lib/types"

interface EditGradingDialogProps {
  item: GradingItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditGradingDialog({ item, open, onOpenChange }: EditGradingDialogProps) {
  const { updateGradingItem } = useCollection()
  const [name, setName] = useState(item.name)
  const [dateSent, setDateSent] = useState(item.dateSent)
  const [gradingCompany, setGradingCompany] = useState<GradingCompany>(item.gradingCompany)
  const [grade, setGrade] = useState(item.grade?.toString() || "")
  const [gradingCost, setGradingCost] = useState(item.gradingCost.toString())
  const [remarks, setRemarks] = useState(item.remarks || "")

  useEffect(() => {
    setName(item.name)
    setDateSent(item.dateSent)
    setGradingCompany(item.gradingCompany)
    setGrade(item.grade?.toString() || "")
    setGradingCost(item.gradingCost.toString())
    setRemarks(item.remarks || "")
  }, [item])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    updateGradingItem(item.id, {
      ...item,
      name,
      dateSent,
      gradingCompany,
      grade: grade ? Number.parseFloat(grade) : undefined,
      gradingCost: Number.parseFloat(gradingCost) || 0,
      remarks,
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Grading Record</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateSent">Date Sent</Label>
                <Input
                  id="dateSent"
                  type="date"
                  value={dateSent}
                  onChange={(e) => setDateSent(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradingCompany">Grading Company</Label>
                <Select value={gradingCompany} onValueChange={(value) => setGradingCompany(value as GradingCompany)}>
                  <SelectTrigger id="gradingCompany">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PSA">PSA</SelectItem>
                    <SelectItem value="BGS">BGS</SelectItem>
                    <SelectItem value="CGC">CGC</SelectItem>
                    <SelectItem value="ACE">ACE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Card Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="grade">Grade (optional)</Label>
                <Input
                  id="grade"
                  type="number"
                  step="0.5"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="Leave empty if pending"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradingCost">Grading Cost ($)</Label>
                <Input
                  id="gradingCost"
                  type="number"
                  step="0.01"
                  value={gradingCost}
                  onChange={(e) => setGradingCost(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea id="remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={3} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
