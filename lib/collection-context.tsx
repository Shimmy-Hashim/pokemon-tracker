"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { CollectionItem, SoldItem, GradingItem } from "./types"
import { createClient } from "@/lib/supabase/client"

interface CollectionContextType {
  currentItems: CollectionItem[]
  soldItems: SoldItem[]
  gradingItems: GradingItem[]
  addItem: (item: CollectionItem) => Promise<void>
  updateItem: (id: string, item: CollectionItem) => Promise<void>
  deleteItem: (id: string) => Promise<void>
  sellItem: (id: string, dateSold: string, soldPrice: number) => Promise<void>
  addSoldItem: (item: SoldItem) => Promise<void>
  updateSoldItem: (id: string, item: SoldItem) => Promise<void>
  deleteSoldItem: (id: string) => Promise<void>
  addGradingItem: (item: GradingItem) => Promise<void>
  updateGradingItem: (id: string, item: GradingItem) => Promise<void>
  deleteGradingItem: (id: string) => Promise<void>
  completeGrading: (
    id: string,
    grade: number,
    purchasePrice: number,
    marketPriceWhenBought: number,
    currentMarketValue: number,
  ) => Promise<void>
}

const CollectionContext = createContext<CollectionContextType | undefined>(undefined)

export function CollectionProvider({ children }: { children: ReactNode }) {
  const [currentItems, setCurrentItems] = useState<CollectionItem[]>([])
  const [soldItems, setSoldItems] = useState<SoldItem[]>([])
  const [gradingItems, setGradingItems] = useState<GradingItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient()

      console.log("[Pokemon Tracker] Loading data from Supabase")

      const { data: currentData, error: currentError } = await supabase
        .from("current_items")
        .select("*")
        .order("created_at", { ascending: false })

      if (currentError) {
        console.error("[Pokemon Tracker] Error loading current items:", currentError)
      } else {
        const items: CollectionItem[] = (currentData || []).map((item) => ({
          id: item.id,
          type: item.item_type as "slab" | "sealed",
          name: item.name,
          gradingCompany: item.grading_company || undefined,
          grade: item.grade ? Number(item.grade) : undefined,
          datePurchased: item.date_purchased,
          purchasePrice: Number(item.purchase_price),
          marketPriceWhenBought: Number(item.market_price_when_bought),
          currentMarketValue: Number(item.current_market_value),
          remarks: item.remarks || "",
        }))
        setCurrentItems(items)
        console.log("[Pokemon Tracker] Loaded", items.length, "current items")
      }

      const { data: soldData, error: soldError } = await supabase
        .from("sold_items")
        .select("*")
        .order("created_at", { ascending: false })

      if (soldError) {
        console.error("[Pokemon Tracker] Error loading sold items:", soldError)
      } else {
        const items: SoldItem[] = (soldData || []).map((item) => ({
          id: item.id,
          type: item.item_type as "slab" | "sealed",
          name: item.name,
          gradingCompany: item.grading_company || undefined,
          grade: item.grade ? Number(item.grade) : undefined,
          datePurchased: item.date_purchased,
          purchasePrice: Number(item.purchase_price),
          marketPriceWhenBought: Number(item.market_price_when_bought),
          currentMarketValue: Number(item.purchase_price),
          dateSold: item.date_sold,
          soldPrice: Number(item.sold_price),
          remarks: item.remarks || "",
        }))
        setSoldItems(items)
        console.log("[Pokemon Tracker] Loaded", items.length, "sold items")
      }

      const { data: gradingData, error: gradingError } = await supabase
        .from("grading_items")
        .select("*")
        .order("created_at", { ascending: false })

      if (gradingError) {
        console.error("[Pokemon Tracker] Error loading grading items:", gradingError)
      } else {
        const items: GradingItem[] = (gradingData || []).map((item) => ({
          id: item.id,
          name: item.name,
          gradingCompany: item.grading_company,
          dateSent: item.date_sent,
          gradingCost: Number(item.grading_cost),
          grade: item.grade ? Number(item.grade) : undefined,
          marketPriceAfterGrading: item.market_price_after_grading
            ? Number(item.market_price_after_grading)
            : undefined,
          remarks: item.remarks || "",
        }))
        setGradingItems(items)
        console.log("[Pokemon Tracker] Loaded", items.length, "grading items")
      }

      setIsLoaded(true)
    }

    loadData()
  }, [])

  const addItem = async (item: CollectionItem) => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("current_items")
      .insert({
        item_type: item.type,
        name: item.name,
        grading_company: item.gradingCompany || null,
        grade: item.grade?.toString() || null,
        date_purchased: item.datePurchased,
        purchase_price: item.purchasePrice,
        market_price_when_bought: item.marketPriceWhenBought,
        current_market_value: item.currentMarketValue,
        remarks: item.remarks || null,
      })
      .select()
      .single()

    if (error) {
      console.error("[Pokemon Tracker] Error adding item:", error)
      return
    }

    const newItem: CollectionItem = {
      id: data.id,
      type: data.item_type as "slab" | "sealed",
      name: data.name,
      gradingCompany: data.grading_company || undefined,
      grade: data.grade ? Number(data.grade) : undefined,
      datePurchased: data.date_purchased,
      purchasePrice: Number(data.purchase_price),
      marketPriceWhenBought: Number(data.market_price_when_bought),
      currentMarketValue: Number(data.current_market_value),
      remarks: data.remarks || "",
    }

    setCurrentItems((prev) => [newItem, ...prev])
  }

  const updateItem = async (id: string, item: CollectionItem) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("current_items")
      .update({
        item_type: item.type,
        name: item.name,
        grading_company: item.gradingCompany || null,
        grade: item.grade?.toString() || null,
        date_purchased: item.datePurchased,
        purchase_price: item.purchasePrice,
        market_price_when_bought: item.marketPriceWhenBought,
        current_market_value: item.currentMarketValue,
        remarks: item.remarks || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error updating item:", error)
      return
    }

    setCurrentItems((prev) => prev.map((i) => (i.id === id ? item : i)))
  }

  const deleteItem = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase.from("current_items").delete().eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error deleting item:", error)
      return
    }

    setCurrentItems((prev) => prev.filter((i) => i.id !== id))
  }

  const sellItem = async (id: string, dateSold: string, soldPrice: number) => {
    const item = currentItems.find((i) => i.id === id)
    if (!item) return

    const supabase = createClient()

    const { data, error: insertError } = await supabase
      .from("sold_items")
      .insert({
        item_type: item.type,
        name: item.name,
        grading_company: item.gradingCompany || null,
        grade: item.grade?.toString() || null,
        date_purchased: item.datePurchased,
        purchase_price: item.purchasePrice,
        market_price_when_bought: item.marketPriceWhenBought,
        date_sold: dateSold,
        sold_price: soldPrice,
        remarks: item.remarks || null,
      })
      .select()
      .single()

    if (insertError) {
      console.error("[Pokemon Tracker] Error adding sold item:", insertError)
      return
    }

    const { error: deleteError } = await supabase.from("current_items").delete().eq("id", id)

    if (deleteError) {
      console.error("[Pokemon Tracker] Error deleting current item:", deleteError)
      return
    }

    const soldItem: SoldItem = {
      id: data.id,
      type: data.item_type as "slab" | "sealed",
      name: data.name,
      gradingCompany: data.grading_company || undefined,
      grade: data.grade ? Number(data.grade) : undefined,
      datePurchased: data.date_purchased,
      purchasePrice: Number(data.purchase_price),
      marketPriceWhenBought: Number(data.market_price_when_bought),
      currentMarketValue: Number(data.purchase_price),
      dateSold: data.date_sold,
      soldPrice: Number(data.sold_price),
      remarks: data.remarks || "",
    }

    setSoldItems((prev) => [soldItem, ...prev])
    setCurrentItems((prev) => prev.filter((i) => i.id !== id))
  }

  const addSoldItem = async (item: SoldItem) => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("sold_items")
      .insert({
        item_type: item.type,
        name: item.name,
        grading_company: item.gradingCompany || null,
        grade: item.grade?.toString() || null,
        date_purchased: item.datePurchased,
        purchase_price: item.purchasePrice,
        market_price_when_bought: item.marketPriceWhenBought,
        date_sold: item.dateSold,
        sold_price: item.soldPrice,
        remarks: item.remarks || null,
      })
      .select()
      .single()

    if (error) {
      console.error("[Pokemon Tracker] Error adding sold item:", error)
      return
    }

    const newItem: SoldItem = {
      id: data.id,
      type: data.item_type as "slab" | "sealed",
      name: data.name,
      gradingCompany: data.grading_company || undefined,
      grade: data.grade ? Number(data.grade) : undefined,
      datePurchased: data.date_purchased,
      purchasePrice: Number(data.purchase_price),
      marketPriceWhenBought: Number(data.market_price_when_bought),
      currentMarketValue: Number(data.purchase_price),
      dateSold: data.date_sold,
      soldPrice: Number(data.sold_price),
      remarks: data.remarks || "",
    }

    setSoldItems((prev) => [newItem, ...prev])
  }

  const updateSoldItem = async (id: string, item: SoldItem) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("sold_items")
      .update({
        item_type: item.type,
        name: item.name,
        grading_company: item.gradingCompany || null,
        grade: item.grade?.toString() || null,
        date_purchased: item.datePurchased,
        purchase_price: item.purchasePrice,
        market_price_when_bought: item.marketPriceWhenBought,
        date_sold: item.dateSold,
        sold_price: item.soldPrice,
        remarks: item.remarks || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error updating sold item:", error)
      return
    }

    setSoldItems((prev) => prev.map((i) => (i.id === id ? item : i)))
  }

  const deleteSoldItem = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase.from("sold_items").delete().eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error deleting sold item:", error)
      return
    }

    setSoldItems((prev) => prev.filter((i) => i.id !== id))
  }

  const addGradingItem = async (item: GradingItem) => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("grading_items")
      .insert({
        name: item.name,
        grading_company: item.gradingCompany,
        date_sent: item.dateSent,
        grading_cost: item.gradingCost,
        grade: item.grade?.toString() || null,
        market_price_after_grading: item.marketPriceAfterGrading || null,
        remarks: item.remarks || null,
      })
      .select()
      .single()

    if (error) {
      console.error("[Pokemon Tracker] Error adding grading item:", error)
      return
    }

    const newItem: GradingItem = {
      id: data.id,
      name: data.name,
      gradingCompany: data.grading_company,
      dateSent: data.date_sent,
      gradingCost: Number(data.grading_cost),
      grade: data.grade ? Number(data.grade) : undefined,
      marketPriceAfterGrading: data.market_price_after_grading ? Number(data.market_price_after_grading) : undefined,
      remarks: data.remarks || "",
    }

    setGradingItems((prev) => [newItem, ...prev])
  }

  const updateGradingItem = async (id: string, item: GradingItem) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("grading_items")
      .update({
        name: item.name,
        grading_company: item.gradingCompany,
        date_sent: item.dateSent,
        grading_cost: item.gradingCost,
        grade: item.grade?.toString() || null,
        market_price_after_grading: item.marketPriceAfterGrading || null,
        remarks: item.remarks || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error updating grading item:", error)
      return
    }

    setGradingItems((prev) => prev.map((i) => (i.id === id ? item : i)))
  }

  const deleteGradingItem = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase.from("grading_items").delete().eq("id", id)

    if (error) {
      console.error("[Pokemon Tracker] Error deleting grading item:", error)
      return
    }

    setGradingItems((prev) => prev.filter((i) => i.id !== id))
  }

  const completeGrading = async (
    id: string,
    grade: number,
    purchasePrice: number,
    marketPriceWhenBought: number,
    currentMarketValue: number,
  ) => {
    const gradingItem = gradingItems.find((i) => i.id === id)
    if (!gradingItem) return

    const supabase = createClient()

    const { data, error: insertError } = await supabase
      .from("current_items")
      .insert({
        item_type: "slab",
        name: gradingItem.name,
        grading_company: gradingItem.gradingCompany,
        grade: grade.toString(),
        date_purchased: gradingItem.dateSent,
        purchase_price: purchasePrice,
        market_price_when_bought: marketPriceWhenBought,
        current_market_value: currentMarketValue,
        remarks: gradingItem.remarks || null,
      })
      .select()
      .single()

    if (insertError) {
      console.error("[Pokemon Tracker] Error adding completed grading item:", insertError)
      return
    }

    const { error: deleteError } = await supabase.from("grading_items").delete().eq("id", id)

    if (deleteError) {
      console.error("[Pokemon Tracker] Error deleting grading item:", deleteError)
      return
    }

    const newItem: CollectionItem = {
      id: data.id,
      type: "slab",
      name: data.name,
      gradingCompany: data.grading_company || undefined,
      grade: Number(data.grade),
      datePurchased: data.date_purchased,
      purchasePrice: Number(data.purchase_price),
      marketPriceWhenBought: Number(data.market_price_when_bought),
      currentMarketValue: Number(data.current_market_value),
      remarks: data.remarks || "",
    }

    setCurrentItems((prev) => [newItem, ...prev])
    setGradingItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <CollectionContext.Provider
      value={{
        currentItems,
        soldItems,
        gradingItems,
        addItem,
        updateItem,
        deleteItem,
        sellItem,
        addSoldItem,
        updateSoldItem,
        deleteSoldItem,
        addGradingItem,
        updateGradingItem,
        deleteGradingItem,
        completeGrading,
      }}
    >
      {children}
    </CollectionContext.Provider>
  )
}

export function useCollection() {
  const context = useContext(CollectionContext)
  if (context === undefined) {
    throw new Error("useCollection must be used within a CollectionProvider")
  }
  return context
}
