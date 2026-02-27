import type {
  Product,
  OptimizationConditions,
  OptimizationResult,
} from "./types"

export function optimize(
  products: Product[],
  conditions: OptimizationConditions
): OptimizationResult | null {
  if (products.length === 0) return null

  const n = Math.min(products.length, 20)
  const subset = products.slice(0, n)

  let best: OptimizationResult | null = null
  let bestScore = -Infinity

  const total = 1 << n

  for (let mask = 1; mask < total; mask++) {
    const selected: Product[] = []

    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) selected.push(subset[i])
    }

    const totalPrice = selected.reduce((s, p) => s + p.price, 0)
    const totalCalories = selected.reduce((s, p) => s + p.calories, 0)
    const totalProtein = selected.reduce((s, p) => s + p.protein, 0)
    const totalFat = selected.reduce((s, p) => s + p.fat, 0)
    const totalCarbs = selected.reduce((s, p) => s + p.carbs, 0)

    if (totalPrice > conditions.budget) continue
    if (totalCalories > conditions.maxCalories) continue
    if (totalProtein < conditions.minProtein) continue

    const avgTaste =
      selected.reduce((s, p) => s + (p.taste ?? 0), 0) / selected.length

    const score = totalProtein * 2 - totalCalories * 0.01 - totalPrice * 0.1 + avgTaste

    if (score > bestScore) {
      bestScore = score

      best = {
        products: selected,
        totalPrice,
        totalCalories,
        totalProtein,
        totalFat,
        totalCarbs,
        score,
      }
    }
  }

  return best
}