
type TranslationDictionary = Record<string, string>;

export const translations: Record<'ar' | 'ja', TranslationDictionary> = {
  ar: {
    // Navigation
    "Shop Dogs": "تسوق للكلاب",
    "Shop Cats": "تسوق للقطط",
    "Bundles": "المجموعات",
    "Health Hub": "مركز الصحة",
    "Account": "حسابي",
    "Search": "بحث",
    
    // Header Utility
    "English": "English",
    "العربية": "العربية",
    "日本語": "日本語",
    
    // Hero
    "Harmonious Health,": "صحة متناغمة،",
    "Scientifically Formulated.": "بتركيبة علمية.",
    "Pure ingredients and tailored nutrition for your companion's longevity.": "مكونات نقية وتغذية مخصصة لطول عمر أليفك.",
    "Start 30s Health Quiz": "ابدأ اختبار الصحة (٣٠ ثانية)",
    "Explore Collection": "استكشف المجموعة",

    // TrustBar
    "Backed by Science": "مدعوم بالعلم",
    "Transparent Sourcing": "مصادر شفافة",
    "Vet Recommended": "يوصي به الأطباء",

    // CategorySplit
    "For Dogs": "للكلاب",
    "Joints, Skin & Vitality": "المفاصل، الجلد والحيوية",
    "Shop Dog Solutions": "تسوق منتجات الكلاب",
    "For Cats": "للقطط",
    "Gut, Kidney & Coat": "الهضم، الكلى والفراء",
    "Shop Cat Solutions": "تسوق منتجات القطط",

    // FeaturedBundles
    "Essential Daily Rituals": "طقوس يومية أساسية",
    "The Mobility Bundle": "مجموعة الحركة",
    "The Gut Health Trio": "ثلاثي صحة الأمعاء",
    "The Radiant Coat Kit": "مجموعة الفراء اللامع",
    "Add to Cart": "أضف إلى السلة",
    "Subscribe & Save": "اشترك ووفر",
    "Every 30 days": "كل ٣٠ يوم",
    "One-time purchase": "شراء مرة واحدة",
    
    // Social Proof
    "\"After 3 months on the Joint Ritual, Kenji is running again. Truly grateful for the noticeable difference.\"": "\"بعد ٣ أشهر على طقوس المفاصل، عاد كينجي للجري مجدداً. ممتنة حقاً للفرق الملحوظ.\"",
    "Verified Buyer": "عميل موثق",

    // Footer
    "Elevating pet nutrition through science and nature. Japanese minimalist principles applied to modern animal wellness.": "نارتقي بتغذية الحيوانات الأليفة من خلال العلم والطبيعة. مبادئ يابانية بسيطة تطبق على رفاهية الحيوان الحديثة.",
    "Shop": "تسوق",
    "Philosophy": "فلسفتنا",
    "Our Science": "علومنا",
    "Sourcing Transparency": "شفافية المصادر",
    "Sustainability": "الاستدامة",
    "Join the Circle": "انضم إلى الدائرة",
    "Wellness tips and exclusive rituals for your companion.": "نصائح صحية وطقوس حصرية لرفيقك.",
    "Email address": "البريد الإلكتروني",
    "Coming Soon: Performance Division (Camels & Falcons)": "قريباً: قسم الأداء (الجمال والصقور)",
    "Privacy": "الخصوصية",
    "Terms": "الشروط",
    "All rights reserved.": "جميع الحقوق محفوظة.",
    
    // Common
    "Subscribe & Save 15%": "اشترك ووفر ١٥٪",
    "Best Value": "أفضل قيمة",
    "Key Actives": "المكونات النشطة",
    "Your Rituals": "طقوسك",
    "Order Summary": "ملخص الطلب",
    "Subtotal": "المجموع الفرعي",
    "Shipping": "الشحن",
    "Free": "مجاني",
    "Total": "المجموع",
    "Checkout": "الدفع",
    "Welcome Back": "مرحبًا بعودتك",
    "Select Amount": "اختر المبلغ",
    "Purchase Gift Card": "شراء بطاقة هدية",
    "Gift Card": "بطاقة هدية",
    
    // Titles & Products (Dogs)
    "The Canine Collection": "مجموعة الكلاب",
    "Refined Nutrition for": "تغذية راقية لـ",
    "Every Stage of Life": "لكل مرحلة من الحياة",
    "Mobility Harmony Chews": "مضغ التناغم الحركي",
    "Fluid movement for aging joints and active spirits.": "حركة مرنة للمفاصل المتقدمة في السن والأرواح النشطة.",
    "Restore the joy of movement. These chews gently support joint lubrication and reduce inflammation.": "استعد متعة الحركة. تدعم هذه القطع تزييت المفاصل وتقليل الالتهاب.",
    "Gut Balance Powder": "مسحوق توازن الأمعاء",
    "Digestive tranquility from the inside out.": "هدوء هضمي من الداخل إلى الخارج.",
    "Radiance Omega Elixir": "إكسير أوميغا للإشراق",
    "Lustrous coat and soothed skin in every drop.": "فراء لامع وجلد مهدأ في كل قطرة.",
    "Zen Serenity Soft Chews": "مضغ الهدوء والسكينة",
    "Peaceful composure for anxious moments.": "هدوء سلمي للحظات القلق.",
    "The Total Vitality Ritual": "طقوس الحيوية الشاملة",
    
    // Titles & Products (Cats)
    "The Feline Collection": "مجموعة القطط",
    "Purity, Balance, and": "نقاء، توازن، و",
    "Quiet Grace": "نعمة هادئة",
    "Kidney Purify Elixir": "إكسير تنقية الكلى",
    "Protective hydration for delicate renal systems.": "ترطيب وقائي لأنظمة الكلى الحساسة.",
    "Velvet Digestion Powder": "مسحوق الهضم المخملي",
    "Smooth transit for a comfortable gut.": "عبور سلس لأمعاء مريحة.",
    "Silk Coat Omega Oil": "زيت أوميغا للفراء الحريري",
    "Radiant luster for the sophisticated feline.": "لمعان مشرق للقطط الراقية.",
    "Lean Metabolism Chews": "مضغ الأيض الرشيق",
    "Graceful energy for the indoor lifestyle.": "طاقة رشيقة لنمط الحياة المنزلي.",
    "The Feline Harmony Ritual": "طقوس التناغم للقطط",
    
    // Bundles
    "Curated Rituals": "طقوس مختارة",
    "Better Together": "أفضل معًا",
    "Our bundles are scientifically paired to work synergistically.": "مجموعاتنا مقترنة علمياً لتعمل بشكل تآزري.",
    "Save 20%": "وفر ٢٠٪",
    "Subscribe & Save an extra 10%": "اشترك ووفر ١٠٪ إضافية",
    "Add Ritual to Cart": "أضف الطقوس للسلة",
    "The Senior Vitality Set": "مجموعة حيوية كبار السن",
    
    // Health Hub
    "The ZenPet Journal": "صحيفة زين بيت",
    "The Knowledge Sanctuary": "ملاذ المعرفة",
    "Where veterinary science meets holistic philosophy.": "حيث يلتقي الطب البيطري بالفلسفة الشمولية.",
    "Stay Informed": "ابقى على اطلاع",
    "Subscribe": "اشترك",
    "Enter your email": "أدخل بريدك الإلكتروني",
    "Load More Articles": "تحميل المزيد من المقالات",
    "The Science of Green Lipped Mussel": "علم بلح البحر الأخضر",
    "The Silent Struggle: Kidney Health in Cats": "الصراع الصامت: صحة الكلى في القطط",
    "Kaizen in Pet Care": "كايزن في رعاية الحيوانات الأليفة",
    
    // Quiz
    "Question 1 of 4": "السؤال ١ من ٤",
    "Who are we formulating for today?": "لمن نصمم التركيبة اليوم؟",
    "My Dog": "كلبي",
    "Loyal companion": "الرفيق المخلص",
    "My Cat": "قطتي",
    "Independent spirit": "الروح المستقلة",
    "How old is your companion?": "كم عمر رفيقك؟",
    "Puppy / Kitten (< 1 year)": "جرو / هريرة (< سنة)",
    "Adult (1 - 7 years)": "بالغ (١ - ٧ سنوات)",
    "Senior (7+ years)": "كبير السن (٧+ سنوات)",
    "Back": "عودة",
    "We've found a match.": "لقد وجدنا تطابقاً.",
    "Based on your inputs, we recommend starting with a foundation of joint support.": "بناءً على مدخلاتك، نوصي بالبدء بأساس لدعم المفاصل.",
    "View Full Recommendation": "عرض التوصية الكاملة",
    
    // Philosophy
    "Our Philosophy": "فلسفتنا",
    "Where ancient wisdom meets modern veterinary science.": "حيث تلتقي الحكمة القديمة بالطب البيطري الحديث.",
    "The Science of Kaizen": "علم الكايزن",
    "At ZenPet, we believe in \"Kaizen\"...": "في زين بيت، نؤمن بـ \"كايزن\" - فلسفة التحسين المستمر...",
    
    // Legal
    "Terms & Privacy Policy": "الشروط وسياسة الخصوصية",
    "Last Updated: October 2023": "آخر تحديث: أكتوبر ٢٠٢٣",
    "Welcome to ZENPET NUTRITION.": "مرحبًا بكم في زين بيت للتغذية.",
    
    // Performance
    "Coming Soon": "قريباً",
    "Elite nutritional engineering for the world's most majestic athletes.": "هندسة غذائية للنخبة لأكثر الرياضيين عظمة في العالم.",
    "Request Early Access": "طلب الوصول المبكر",
    "Notify Me": "أعلمني",
    
    // Gift Cards
    "The Gift of Wellness": "هدية العافية",
    "Give the gift of choice.": "امنح هدية الاختيار.",
  },
  ja: {
    // Navigation
    "Shop Dogs": "犬用製品",
    "Shop Cats": "猫用製品",
    "Bundles": "セット商品",
    "Health Hub": "ヘルスケア・ハブ",
    "Account": "アカウント",
    "Search": "検索",
    
    // Header Utility
    "English": "English",
    "العربية": "العربية",
    "日本語": "日本語",
    
    // Hero
    "Harmonious Health,": "調和のとれた健康、",
    "Scientifically Formulated.": "科学的な処方。",
    "Pure ingredients and tailored nutrition for your companion's longevity.": "純粋な成分と、愛犬・愛猫の長寿のための特注栄養学。",
    "Start 30s Health Quiz": "30秒健康診断を始める",
    "Explore Collection": "コレクションを見る",

    // TrustBar
    "Backed by Science": "科学的根拠",
    "Transparent Sourcing": "透明性のある調達",
    "Vet Recommended": "獣医師推奨",

    // CategorySplit
    "For Dogs": "犬用",
    "Joints, Skin & Vitality": "関節・皮膚・活力",
    "Shop Dog Solutions": "犬用製品を見る",
    "For Cats": "猫用",
    "Gut, Kidney & Coat": "腸内・腎臓・被毛",
    "Shop Cat Solutions": "猫用製品を見る",

    // FeaturedBundles
    "Essential Daily Rituals": "毎日の必須習慣",
    "The Mobility Bundle": "関節ケアセット",
    "The Gut Health Trio": "腸活トリオ",
    "The Radiant Coat Kit": "輝く毛並みキット",
    "Add to Cart": "カートに追加",
    "Subscribe & Save": "定期購入でお得",
    "Every 30 days": "30日ごとにお届け",
    "One-time purchase": "通常購入",
    
    // Social Proof
    "\"After 3 months on the Joint Ritual, Kenji is running again. Truly grateful for the noticeable difference.\"": "「関節ケアセットを始めて3ヶ月、ケンジがまた走れるようになりました。明らかな違いに本当に感謝しています。」",
    "Verified Buyer": "購入者",

    // Footer
    "Elevating pet nutrition through science and nature. Japanese minimalist principles applied to modern animal wellness.": "科学と自然を通じてペットの栄養を高める。日本のミニマリズムの原則を現代の動物のウェルネスに応用しています。",
    "Shop": "ショップ",
    "Philosophy": "哲学",
    "Our Science": "科学的アプローチ",
    "Sourcing Transparency": "調達の透明性",
    "Sustainability": "サステナビリティ",
    "Join the Circle": "コミュニティに参加",
    "Wellness tips and exclusive rituals for your companion.": "愛犬・愛猫のためのウェルネスのヒントと限定リチュアル。",
    "Email address": "メールアドレス",
    "Coming Soon: Performance Division (Camels & Falcons)": "近日公開：パフォーマンス部門（ラクダ・ハヤブサ）",
    "Privacy": "プライバシー",
    "Terms": "利用規約",
    "All rights reserved.": "All rights reserved.",
    
    // Common
    "Subscribe & Save 15%": "定期購入で15%OFF",
    "Best Value": "ベストバリュー",
    "Key Actives": "主要成分",
    "Your Rituals": "カートの中身",
    "Order Summary": "注文概要",
    "Subtotal": "小計",
    "Shipping": "送料",
    "Free": "無料",
    "Total": "合計",
    "Checkout": "購入手続きへ",
    "Welcome Back": "おかえりなさい",
    "Select Amount": "金額を選択",
    "Purchase Gift Card": "ギフトカードを購入",
    "Gift Card": "ギフトカード",
    
    // Titles & Products (Dogs)
    "The Canine Collection": "ドッグ・コレクション",
    "Refined Nutrition for": "洗練された栄養を、",
    "Every Stage of Life": "あらゆるライフステージに",
    "Mobility Harmony Chews": "モビリティ・ハーモニー・チュー",
    "Fluid movement for aging joints and active spirits.": "加齢による関節の衰えと活動的な精神に、流れるような動きを。",
    "Restore the joy of movement. These chews gently support joint lubrication and reduce inflammation.": "動く喜びを取り戻す。関節の潤滑を優しくサポートし、炎症を抑えます。",
    "Gut Balance Powder": "ガット・バランス・パウダー",
    "Digestive tranquility from the inside out.": "内側から溢れる消化の静けさ。",
    "Radiance Omega Elixir": "ラディアンス・オメガ・エリクサー",
    "Lustrous coat and soothed skin in every drop.": "一滴一滴に、艶やかな被毛と健やかな肌を。",
    "Zen Serenity Soft Chews": "ゼン・セレニティ・ソフトチュー",
    "Peaceful composure for anxious moments.": "不安な瞬間に、穏やかな落ち着きを。",
    "The Total Vitality Ritual": "トータル・バイタリティ・リチュアル",
    
    // Titles & Products (Cats)
    "The Feline Collection": "キャット・コレクション",
    "Purity, Balance, and": "純粋さ、バランス、そして",
    "Quiet Grace": "静かなる気品",
    "Kidney Purify Elixir": "キドニー・ピュリファイ・エリクサー",
    "Protective hydration for delicate renal systems.": "繊細な腎臓システムのための保護的な水分補給。",
    "Velvet Digestion Powder": "ベルベット・ダイジェスチョン・パウダー",
    "Smooth transit for a comfortable gut.": "快適な腸のためのスムーズな通過。",
    "Silk Coat Omega Oil": "シルクコート・オメガオイル",
    "Radiant luster for the sophisticated feline.": "洗練された猫のための輝く光沢。",
    "Lean Metabolism Chews": "リーン・メタボリズム・チュー",
    "Graceful energy for the indoor lifestyle.": "室内飼いのライフスタイルに、優雅なエネルギーを。",
    "The Feline Harmony Ritual": "フェライン・ハーモニー・リチュアル",
    
    // Bundles
    "Curated Rituals": "厳選されたリチュアル",
    "Better Together": "セットでより良く",
    "Our bundles are scientifically paired to work synergistically.": "当社のバンドルは、相乗効果を発揮するように科学的にペアリングされています。",
    "Save 20%": "20%OFF",
    "Subscribe & Save an extra 10%": "定期購入でさらに10%OFF",
    "Add Ritual to Cart": "リチュアルをカートに追加",
    "The Senior Vitality Set": "シニア・バイタリティ・セット",
    
    // Health Hub
    "The ZenPet Journal": "ZenPetジャーナル",
    "The Knowledge Sanctuary": "知識の聖域",
    "Where veterinary science meets holistic philosophy.": "獣医学とホリスティック哲学が出会う場所。",
    "Stay Informed": "最新情報を受け取る",
    "Subscribe": "登録する",
    "Enter your email": "メールアドレスを入力",
    "Load More Articles": "記事をもっと見る",
    "The Science of Green Lipped Mussel": "モエギイガイの科学",
    "The Silent Struggle: Kidney Health in Cats": "静かなる闘い：猫の腎臓の健康",
    "Kaizen in Pet Care": "ペットケアにおける「改善」",
    
    // Quiz
    "Question 1 of 4": "質問 1 / 4",
    "Who are we formulating for today?": "今日は誰のために処方しますか？",
    "My Dog": "愛犬",
    "Loyal companion": "忠実なパートナー",
    "My Cat": "愛猫",
    "Independent spirit": "自由な魂",
    "How old is your companion?": "年齢はいくつですか？",
    "Puppy / Kitten (< 1 year)": "パピー / キトン（1歳未満）",
    "Adult (1 - 7 years)": "アダルト（1〜7歳）",
    "Senior (7+ years)": "シニア（7歳以上）",
    "Back": "戻る",
    "We've found a match.": "最適な製品が見つかりました。",
    "Based on your inputs, we recommend starting with a foundation of joint support.": "入力内容に基づき、関節サポートの基礎から始めることをお勧めします。",
    "View Full Recommendation": "推奨内容をすべて見る",
    
    // Philosophy
    "Our Philosophy": "私たちの哲学",
    "Where ancient wisdom meets modern veterinary science.": "古代の知恵と現代の獣医学が出会う場所。",
    "The Science of Kaizen": "「改善」の科学",
    "At ZenPet, we believe in \"Kaizen\"...": "ZenPetでは、継続的な改善を意味する日本の哲学「改善（カイゼン）」を信条としています...",
    
    // Legal
    "Terms & Privacy Policy": "利用規約とプライバシーポリシー",
    "Last Updated: October 2023": "最終更新日：2023年10月",
    "Welcome to ZENPET NUTRITION.": "ZENPET NUTRITIONへようこそ。",
    
    // Performance
    "Coming Soon": "近日公開",
    "Elite nutritional engineering for the world's most majestic athletes.": "世界で最も荘厳なアスリートのための、エリート栄養工学。",
    "Request Early Access": "早期アクセスをリクエスト",
    "Notify Me": "通知を受け取る",
    
    // Gift Cards
    "The Gift of Wellness": "ウェルネスの贈り物",
    "Give the gift of choice.": "選べる喜びを贈りましょう。",
  }
};
