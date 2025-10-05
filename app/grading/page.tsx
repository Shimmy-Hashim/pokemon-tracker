"use client"

import { useState, useMemo } from "react"
import { useCollection } from "@/lib/collection-context"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2, CheckCircle } from "lucide-react"
import { AddGradingDialog } from "@/components/add-grading-dialog"
import { EditGradingDialog } from "@/components/edit-grading-dialog"
import { CompleteGradingDialog } from "@/components/complete-grading-dialog"
import type { GradingItem } from "@/lib/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

type FilterType = "all" | "PSA" | "CGC" | "BGS"
type SortType = "date-desc" | "date-asc" | "cost-desc" | "cost-asc" | "name-asc" | "name-desc"

export default function GradingPage() {
  const { gradingItems, deleteGradingItem } = useCollection()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<GradingItem | null>(null)
  const [completingItem, setCompletingItem] = useState<GradingItem | null>(null)
  const [filter, setFilter] = useState<FilterType>("all")
  const [sortBy, setSortBy] = useState<SortType>("date-desc")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAndSortedItems = useMemo(() => {
    let items = [...gradingItems]

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.gradingCompany.toLowerCase().includes(query) ||
          item.grade?.toString().includes(query) ||
          item.remarks?.toLowerCase().includes(query),
      )
    }

    if (filter !== "all") {
      items = items.filter((item) => item.gradingCompany === filter)
    }

    items.sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return new Date(b.dateSent).getTime() - new Date(a.dateSent).getTime()
        case "date-asc":
          return new Date(a.dateSent).getTime() - new Date(b.dateSent).getTime()
        case "cost-desc":
          return b.gradingCost - a.gradingCost
        case "cost-asc":
          return a.gradingCost - b.gradingCost
        case "name-asc":
          return a.name.localeCompare(b.name)
        case "name-desc":
          return b.name.localeCompare(a.name)
        default:
          return 0
      }
    })

    return items
  }, [gradingItems, filter, sortBy, searchQuery])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-SG", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const totalGradingCost = gradingItems.reduce((sum, item) => sum + item.gradingCost, 0)

  return (
    <div className="container mx-auto px-4 py-4 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Grading Tracker</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            {filteredAndSortedItems.length} {filteredAndSortedItems.length === 1 ? "card" : "cards"} being graded
            {(searchQuery || filter !== "all") && ` (filtered from ${gradingItems.length})`}
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Add Grading Record
        </Button>
      </div>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by card name, company, grade, or remarks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortType)}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-desc">Date (Newest)</SelectItem>
                  <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                  <SelectItem value="cost-desc">Cost (High to Low)</SelectItem>
                  <SelectItem value="cost-asc">Cost (Low to High)</SelectItem>
                  <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                  <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-muted-foreground flex items-center">Filter by Company:</span>
              <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">
                All
              </Button>
              <Button variant={filter === "PSA" ? "default" : "outline"} onClick={() => setFilter("PSA")} size="sm">
                PSA
              </Button>
              <Button variant={filter === "CGC" ? "default" : "outline"} onClick={() => setFilter("CGC")} size="sm">
                CGC
              </Button>
              <Button variant={filter === "BGS" ? "default" : "outline"} onClick={() => setFilter("BGS")} size="sm">
                BGS
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Cards Being Graded</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{gradingItems.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Grading Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalGradingCost.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">Date Sent</TableHead>
                  <TableHead className="whitespace-nowrap">Card Name</TableHead>
                  <TableHead className="whitespace-nowrap">Company</TableHead>
                  <TableHead className="whitespace-nowrap">Grade</TableHead>
                  <TableHead className="whitespace-nowrap">Grading Cost</TableHead>
                  <TableHead className="whitespace-nowrap">Remarks</TableHead>
                  <TableHead className="text-right whitespace-nowrap">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      {gradingItems.length === 0
                        ? "No cards being graded. Add your first grading record to get started."
                        : "No items match the current filter"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAndSortedItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="whitespace-nowrap">{formatDate(item.dateSent)}</TableCell>
                      <TableCell className="font-medium whitespace-nowrap">{item.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.gradingCompany}</Badge>
                      </TableCell>
                      <TableCell>
                        {item.grade ? <Badge>{item.grade}</Badge> : <Badge variant="secondary">Pending</Badge>}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">${item.gradingCost.toFixed(2)}</TableCell>
                      <TableCell className="max-w-xs truncate">{item.remarks || "-"}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {!item.grade && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setCompletingItem(item)}
                              title="Complete Grading"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" onClick={() => setEditingItem(item)} title="Edit">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this grading record?")) {
                                deleteGradingItem(item.id)
                              }
                            }}
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddGradingDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
      {editingItem && (
        <EditGradingDialog
          item={editingItem}
          open={!!editingItem}
          onOpenChange={(open) => !open && setEditingItem(null)}
        />
      )}
      {completingItem && (
        <CompleteGradingDialog
          item={completingItem}
          open={!!completingItem}
          onOpenChange={(open) => !open && setCompletingItem(null)}
        />
      )}
    </div>
  )
}
