export type Category =
  | "highProtein"
  | "meal"
  | "snack"
  | "dessert"

export type Product = {
  id: string
  name: string
  category: Category | string
  price: number

  calories: number
  protein: number
  fat: number
  carbs: number

  taste?: number
  image?: string
}

export type OptimizationConditions = {
  minProtein: number
  maxCalories: number
  budget: number
}

export type OptimizationResult = {
  products: Product[]

  totalPrice: number
  totalCalories: number
  totalProtein: number
  totalFat: number
  totalCarbs: number

  score: number
}