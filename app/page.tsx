"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { OptimizationConditionsCard } from "@/components/optimization-conditions"
import { ResultCard } from "@/components/result-card"
import { optimize } from "@/lib/optimizer"
import { supabase } from "@/lib/supabaseClient"
import { presetFoods } from "@/lib/presetFoods"

import type {
  Product,
  OptimizationConditions,
  OptimizationResult,
} from "@/lib/types"

const categories = [
  { id: "all", label: "すべて" },
  { id: "highProtein", label: "高タンパク" },
  { id: "meal", label: "主食" },
  { id: "snack", label: "スナック" },
  { id: "dessert", label: "のみ物" },
]

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  const [result, setResult] = useState<OptimizationResult | null>(null)
  const [conditions, setConditions] =
    useState<OptimizationConditions | null>(null)
  const [hasRun, setHasRun] = useState(false)

  const [history, setHistory] = useState<any[]>([])
  const [showHistory, setShowHistory] = useState(false)

  function handleAddProduct(product: Product) {
    setProducts((prev) => {
      if (prev.find((p) => p.id === product.id)) return prev
      return [...prev, product]
    })
  }

  function handleRemoveProduct(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  function handleOptimize(conds: OptimizationConditions) {
    setConditions(conds)
    const res = optimize(products, conds)
    setResult(res)
    setHasRun(true)
  }

  async function saveMealRecord() {
    if (!result) return

    const { error } = await supabase.from("meal_records").insert([
      {
        data: {
          date: new Date().toISOString(),
          products,
          result,
        },
      },
    ])

    if (error) {
      console.error(error)
      alert("保存失敗")
    } else {
      alert("保存成功 🎉")
    }
  }

  async function fetchHistory() {
    const { data, error } = await supabase
      .from("meal_records")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)

    if (!error) {
      setHistory(data ?? [])
      setShowHistory(true)
    }
  }

  const filteredFoods = useMemo(() => {
    if (selectedCategory === "all") return presetFoods
    return presetFoods.filter((f) => f.category === selectedCategory)
  }, [selectedCategory])

  const funnyComment = useMemo(() => {
    if (!hasRun || !result) return null

    if (result.totalCalories > 1000) return "胃袋がプロ契約を結びました。"
    if (result.totalPrice > 0 && result.totalPrice < 300)
      return "節約界の新星、ここに爆誕。"
    if (result.totalProtein > 60) return "筋肉がログインしました。"
    if (result.totalCalories === 0) return "空気を食べるタイプですね。"

    return "堅実すぎて逆に面白い。"
  }, [hasRun, result])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-8">

        {/* ⭐ HERO / コンセプト（変更なし） */}
        <section className="rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-6 md:p-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
              ファミマ食を  
              <span className="text-primary">科学的に最適化！</span>
            </h1>

            <p className="text-muted-foreground text-sm md:text-base">
              予算・カロリー・タンパク質条件から  
              あなたに最適な組み合わせを瞬時に計算。  
              ダイエット・節約・筋トレすべてに対応。
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-full bg-muted text-xs">
                ⚡ 3秒で最適化
              </span>
              <span className="px-3 py-1 rounded-full bg-muted text-xs">
                🧠 栄養バランス計算
              </span>
              <span className="px-3 py-1 rounded-full bg-muted text-xs">
                💰 予算管理
              </span>
            </div>
          </div>
        </section>

        {/* ⭐ 使い方（変更なし） */}
        <section className="grid md:grid-cols-3 gap-4">
          <div className="rounded-xl border p-4 bg-card">
            <div className="text-sm font-semibold mb-1">① 商品を選ぶ</div>
            <div className="text-xs text-muted-foreground">
              カテゴリーから気になる商品をタップ
            </div>
          </div>

          <div className="rounded-xl border p-4 bg-card">
            <div className="text-sm font-semibold mb-1">② 条件を入力</div>
            <div className="text-xs text-muted-foreground">
              予算・カロリー・タンパク質を設定
            </div>
          </div>

          <div className="rounded-xl border p-4 bg-card">
            <div className="text-sm font-semibold mb-1">③ 最適結果</div>
            <div className="text-xs text-muted-foreground">
              ベストな組み合わせを自動算出
            </div>
          </div>
        </section>

        {/* ⭐ カテゴリ */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full border text-sm transition ${
                selectedCategory === cat.id
                  ? "bg-primary text-white"
                  : "hover:bg-muted"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ⭐ 商品一覧（価格表示のみ追加） */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredFoods.map((food) => {
            const selected = products.find((p) => p.id === food.id)

            return (
              <div
                key={food.id}
                onClick={() => handleAddProduct(food)}
                className={`cursor-pointer rounded-xl border p-3 transition hover:shadow-md ${
                  selected ? "ring-2 ring-primary" : ""
                }`}
              >
                <img
                  src={food.image ?? "/placeholder.png"}
                  className="w-full h-24 object-cover rounded-md mb-2"
                />

                <div className="text-sm font-medium">{food.name}</div>

                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{food.calories} kcal</span>
                  <span className="font-medium text-foreground">
                    ¥{food.price}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ⭐ 選択中 */}
        {products.length > 0 && (
          <div className="rounded-xl border p-4 bg-card">
            <div className="font-medium mb-2">🧺 選択中の商品</div>
            <div className="flex flex-wrap gap-2">
              {products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleRemoveProduct(p.id)}
                  className="px-3 py-1 bg-muted rounded-full text-sm hover:bg-muted/70"
                >
                  {p.name} ✕
                </button>
              ))}
            </div>
          </div>
        )}

        <OptimizationConditionsCard
          onOptimize={handleOptimize}
          isDisabled={products.length === 0}
        />

        <ResultCard
          result={result}
          conditions={conditions}
          hasRun={hasRun}
        />

        {hasRun && result && (
          <div className="flex gap-3">
            <button
              onClick={saveMealRecord}
              className="rounded-lg bg-primary px-4 py-2 text-white hover:opacity-90"
            >
              💾 保存
            </button>

            <button
              onClick={fetchHistory}
              className="rounded-lg border px-4 py-2 hover:bg-muted"
            >
              📜 履歴表示
            </button>
          </div>
        )}

        {showHistory && (
          <div className="rounded-xl border p-4">
            <h2 className="mb-4 font-semibold text-lg">📜 保存履歴</h2>

            <div className="space-y-4">
              {history.map((item) => {
                const res = item.data?.result
                const selectedProducts = res?.products ?? []

                return (
                  <div key={item.id} className="rounded-xl border p-4 bg-card">
                    <div className="text-sm text-muted-foreground mb-2">
                      🕒 {new Date(item.created_at).toLocaleString()}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                      <div>🔥 {res?.totalCalories}</div>
                      <div>💪 {res?.totalProtein}</div>
                      <div>💰 ¥{res?.totalPrice}</div>
                      <div>🥑 {res?.totalFat}</div>
                    </div>

                    <div>
                      <div className="font-medium mb-1">🍽 最適商品</div>

                      {selectedProducts.length === 0 ? (
                        <div className="text-sm text-muted-foreground">
                          商品データなし
                        </div>
                      ) : (
                        <ul className="text-sm space-y-1">
                          {selectedProducts.map((p: Product) => (
                            <li
                              key={p.id}
                              className="flex justify-between border-b pb-1"
                            >
                              <span>{p.name}</span>
                              <span className="text-muted-foreground">
                                {p.calories} kcal
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {funnyComment && (
          <div className="rounded-xl border bg-muted p-4 text-sm">
            🤖 コメント：
            <span className="ml-2 font-semibold">{funnyComment}</span>
          </div>
        )}
      </main>
    </div>
  )
}