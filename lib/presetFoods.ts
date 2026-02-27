export type PresetFood = {
  id: string
  name: string
  price: number
  calories: number
  protein: number
  fat: number
  carbs: number
  vitaminC?: number | null
  image: string
  category: string
}

export const presetFoods: PresetFood[] = [
  // 🍗 高タンパク
  { id: "f01", name: "サラダチキン プレーン", price: 238, calories: 115, protein: 24, fat: 1.5, carbs: 0.5, vitaminC: null, image: "/images/Foods/saladachicken.png", category: "highProtein" },
  { id: "f02", name: "サラダチキン ハーブ", price: 238, calories: 118, protein: 23, fat: 1.8, carbs: 1, vitaminC: null, image: "/images/Foods/saladachickenh.png", category: "highProtein" },
  { id: "f03", name: "焼き鳥 もも", price: 180, calories: 210, protein: 18, fat: 14, carbs: 2, vitaminC: null, image: "/images/Foods/yakitori.png", category: "highProtein" },
  { id: "f04", name: "ハンバーグ弁当", price: 498, calories: 620, protein: 22, fat: 28, carbs: 70, vitaminC: 5, image: "/images/Foods/hamba.png", category: "meal" },
  { id: "f05", name: "唐揚げ弁当", price: 498, calories: 720, protein: 25, fat: 35, carbs: 72, vitaminC: 4, image: "/images/Foods/karaage.png", category: "meal" },

  // 🍙 主食
  { id: "f06", name: "おにぎり 鮭", price: 160, calories: 180, protein: 6, fat: 3, carbs: 36, vitaminC: null, image: "/images/Foods/shake.onigiri.png", category: "meal" },
  { id: "f07", name: "おにぎり ツナマヨ", price: 165, calories: 210, protein: 5, fat: 7, carbs: 35, vitaminC: null, image: "/images/Foods/tuna_onigiri.png", category: "meal" },
  { id: "f08", name: "おにぎり 昆布", price: 150, calories: 170, protein: 4, fat: 2, carbs: 36, vitaminC: null, image: "/images/Foods/konbu_onigiri.png", category: "meal" },
  { id: "f09", name: "おにぎり 梅", price: 150, calories: 165, protein: 4, fat: 1.5, carbs: 36, vitaminC: 2, image: "/images/Foods/ume_onigiri.png", category: "meal" },
  { id: "f10", name: "おにぎり 明太子", price: 170, calories: 175, protein: 5, fat: 2, carbs: 36, vitaminC: null, image: "/images/Foods/mentai_onigiri.png", category: "meal" },

  // 🥗 サイド
  { id: "f11", name: "グリーンサラダ", price: 198, calories: 45, protein: 2, fat: 1, carbs: 8, vitaminC: 20, image: "/images/Foods/green.png", category: "meal" },
  { id: "f12", name: "ネバネバサラダ", price: 210, calories: 180, protein: 4, fat: 10, carbs: 18, vitaminC: 10, image: "/images/Foods/nebaneba.png", category: "meal" },
  { id: "f13", name: "サラダチキンのサラダ", price: 210, calories: 220, protein: 5, fat: 11, carbs: 25, vitaminC: 6, image: "/images/Foods/chickensalada.png", category: "meal" },
  { id: "f14", name: "パリパリ麺サラダ", price: 198, calories: 120, protein: 2, fat: 6, carbs: 14, vitaminC: 18, image: "/images/Foods/paripari.png", category: "meal" },
  { id: "f15", name: "チョレギサラダ", price: 180, calories: 90, protein: 3, fat: 3, carbs: 12, vitaminC: 2, image: "/images/Foods/choregi.png", category: "meal" },

  // 🥪 パン
  { id: "f16", name: "たまごサンド", price: 298, calories: 320, protein: 10, fat: 16, carbs: 32, vitaminC: 3, image: "/images/Foods/tamago.png", category: "meal" },
  { id: "f17", name: "ハムサンド", price: 298, calories: 300, protein: 12, fat: 14, carbs: 30, vitaminC: 3, image: "/images/Foods/ham.png", category: "meal" },
  { id: "f18", name: "ミックスサンド", price: 320, calories: 340, protein: 11, fat: 17, carbs: 35, vitaminC: 4, image: "/images/Foods/mix.png", category: "meal" },
  { id: "f19", name: "ハムカツサンド", price: 420, calories: 520, protein: 18, fat: 28, carbs: 48, vitaminC: 2, image: "/images/Foods/katu.png", category: "meal" },
  { id: "f20", name: "テリヤキチキンサンド", price: 298, calories: 310, protein: 13, fat: 15, carbs: 30, vitaminC: 1, image: "/images/Foods/teriyaki.png", category: "meal" },

  // 🥤 デザート扱い
  { id: "f21", name: "ブラックコーヒー", price: 120, calories: 5, protein: 0, fat: 0, carbs: 1, vitaminC: null, image: "/images/Foods/black.png", category: "dessert" },
  { id: "f22", name: "カフェラテ", price: 180, calories: 110, protein: 6, fat: 4, carbs: 12, vitaminC: 0, image: "/images/Foods/carelatte.png", category: "dessert" },
  { id: "f23", name: "飲むヨーグルト", price: 150, calories: 95, protein: 1, fat: 0, carbs: 22, vitaminC: 60, image: "/images/Foods/nomu.png", category: "dessert" },
  { id: "f24", name: "飲むヨーグルトアロエ", price: 160, calories: 70, protein: 2, fat: 0, carbs: 16, vitaminC: 45, image: "/images/Foods/nomuaroe.png", category: "dessert" },
  { id: "f25", name: "ティーラテ", price: 140, calories: 90, protein: 7, fat: 4, carbs: 6, vitaminC: 1, image: "/images/Foods/tealatte.png", category: "dessert" },


  // 🍫 スナック
  { id: "f31", name: "ビーフジャーキー", price: 198, calories: 200, protein: 15, fat: 7, carbs: 20, vitaminC: 0, image: "/images/Foods/beef.png", category: "highProtein" },
  { id: "f32", name: "チョコレート", price: 150, calories: 230, protein: 3, fat: 14, carbs: 24, vitaminC: 0, image: "/images/Foods/choco.png", category: "snack" },
  { id: "f33", name: "ポテトチップス", price: 160, calories: 330, protein: 4, fat: 20, carbs: 34, vitaminC: 5, image: "/images/Foods/potate.png", category: "snack" },
  { id: "f34", name: "カシューナッツ", price: 280, calories: 290, protein: 8, fat: 24, carbs: 10, vitaminC: 0, image: "/images/Foods/kash.png", category: "highProtein" },
  { id: "f35", name: "梅干シート", price: 140, calories: 100, protein: 4, fat: 3, carbs: 15, vitaminC: 1, image: "/images/Foods/umesheet.png", category: "snack" },

  // 🍜 麺・弁当
  { id: "f36", name: "ざるそば", price: 430, calories: 340, protein: 12, fat: 2, carbs: 70, vitaminC: 2, image: "/images/Foods/zaru.png", category: "meal" },
  { id: "f37", name: "カレーうどん", price: 498, calories: 420, protein: 15, fat: 10, carbs: 65, vitaminC: 8, image: "/images/Foods/kare_udon.png", category: "meal" },
  { id: "f38", name: "味噌ラーメン", price: 450, calories: 550, protein: 14, fat: 22, carbs: 70, vitaminC: 6, image: "/images/Foods/miso.png", category: "meal" },
  { id: "f39", name: "パスタ ミートソース", price: 520, calories: 600, protein: 18, fat: 20, carbs: 78, vitaminC: 4, image: "/images/Foods/mi-to.png", category: "meal" },
  { id: "f40", name: "カルボナーラ", price: 540, calories: 650, protein: 20, fat: 28, carbs: 70, vitaminC: 3, image: "/images/Foods/karubo.png", category: "meal" },

  { id: "f41", name: "幕の内弁当", price: 598, calories: 650, protein: 25, fat: 20, carbs: 85, vitaminC: 10, image: "/images/Foods/makunouchi.png", category: "meal" },
  { id: "f42", name: "他人丼", price: 520, calories: 580, protein: 22, fat: 18, carbs: 80, vitaminC: 5, image: "/images/Foods/tanin.png", category: "meal" },
  { id: "f43", name: "牛カルビ重", price: 520, calories: 620, protein: 23, fat: 22, carbs: 82, vitaminC: 4, image: "/images/Foods/karubi.png", category: "meal" },
  { id: "f44", name: "カレーライス", price: 540, calories: 700, protein: 18, fat: 24, carbs: 95, vitaminC: 6, image: "/images/Foods/kare.png", category: "meal" },
  { id: "f45", name: "オムライス&ナポリタン", price: 520, calories: 650, protein: 16, fat: 20, carbs: 90, vitaminC: 5, image: "/images/Foods/omu_nap.png", category: "meal" },
]