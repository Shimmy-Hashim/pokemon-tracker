export type GradingCompany = "PSA" | "BGS" | "CGC" | "ACE"
export type ItemType = "slab" | "sealed"

export interface CollectionItem {
  id: string
  type: ItemType
  name: string
  datePurchased: string
  purchasePrice: number
  marketPriceWhenBought: number
  currentMarketValue: number
  gradingCompany?: GradingCompany
  grade?: number
  remarks?: string
}

export interface SoldItem extends CollectionItem {
  dateSold: string
  soldPrice: number
}

export interface GradingItem {
  id: string
  name: string
  dateSent: string
  gradingCompany: GradingCompany
  grade?: number
  gradingCost: number
  remarks?: string
}
