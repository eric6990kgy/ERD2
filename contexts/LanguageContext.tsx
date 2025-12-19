
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'fr' | 'zh-TW' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// Fix: Declare the LanguageContext which was missing and causing errors in all consuming components.
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav_design_philosophy": { "fr": "Philosophie du Design", "zh-TW": "設計理念", "en": "Design Philosophy" },

  // Design Philosophy Page
  "philo_title": { "fr": "Philosophie du Design", "zh-TW": "設計理念與策略", "en": "Design Philosophy & Strategy" },
  "philo_subtitle": { "fr": "Fusionner l'efficacité e-commerce et l'élégance à la française.", "zh-TW": "融合電商的高效轉換與法式優雅美學。", "en": "Merging e-commerce efficiency with French elegance." },
  "philo_core_concept": { "fr": "Concept Cœur", "zh-TW": "核心概念", "en": "Core Concept" },
  "philo_core_title": { "fr": "Luxe Fonctionnel", "zh-TW": "功能性奢華 (Functional Luxury)", "en": "Functional Luxury" },
  "philo_core_desc": { "fr": "Nous utilisons la structure de conversion d'Amazon (Buy Box, réassurance) mais nous l'habillons avec les codes du luxe (espace, typographie, narration).", "zh-TW": "我們保留了 Amazon 的高轉換率架構（購買框、信任訊號），但披上了精品的皮層（留白、襯線字、敘事性）。這就像是在羅浮宮裡放置了一台最高效的收銀機。", "en": "We use Amazon's high-conversion structure (Buy Box, trust signals) but dress it with luxury codes (white space, typography, storytelling)." },
  "philo_color_title": { "fr": "Palette de Couleurs", "zh-TW": "色彩策略", "en": "Color Strategy" },
  "philo_color_navy": { "fr": "Bleu Marine Français: Autorité & Confiance", "zh-TW": "法國海軍藍：權威與信任", "en": "French Navy Blue: Authority & Trust" },
  "philo_color_gold": { "fr": "Or Mat: Luxe & Accent", "zh-TW": "啞光金：奢華與視覺焦點", "en": "Matte Gold: Luxury & Focus" },
  "philo_color_cream": { "fr": "Crème Douce: Chaleur & Papier", "zh-TW": "柔和米白：溫暖與紙質感（避免純白刺眼）", "en": "Soft Cream: Warmth & Paper Texture" },
  "philo_typo_title": { "fr": "Typographie", "zh-TW": "字體系統", "en": "Typography" },
  "philo_typo_serif": { "fr": "Playfair Display: Éditorial & Élégance", "zh-TW": "Playfair Display (襯線體)：雜誌感、傳統優雅", "en": "Playfair Display: Editorial & Elegance" },
  "philo_typo_sans": { "fr": "Lato: Lisibilité & Tech", "zh-TW": "Lato (無襯線體)：資訊清晰度、現代科技感", "en": "Lato: Readability & Tech" },
  "philo_ux_title": { "fr": "Psychologie UX", "zh-TW": "UX 心理學", "en": "UX Psychology" },
  "philo_ux_1": { "fr": "Réassurance Locale", "zh-TW": "在地化安撫", "en": "Local Reassurance" },
  "philo_ux_1_desc": { "fr": "Colissimo, Numéro en 01, Adresse Parisienne.", "zh-TW": "強調 Colissimo 物流與巴黎發貨，消除對跨境電商的疑慮。", "en": "Emphasizing Colissimo logistics and Paris dispatch to remove cross-border doubts." },
  "philo_ux_2": { "fr": "Friction Réduite", "zh-TW": "降低阻力", "en": "Reduced Friction" },
  "philo_ux_2_desc": { "fr": "Garantie 2 ans, Buy Box claire.", "zh-TW": "清晰的保固承諾與購買框設計，降低高單價猶豫期。", "en": "Clear 2-year warranty and Buy Box design to lower hesitation for high-ticket items." },

  // Header
  "shipping_banner": { "fr": "🇫🇷 Livraison offerte et expédiée depuis Paris", "zh-TW": "🇫🇷 法國巴黎直送免運費", "en": "🇫🇷 Free shipping & dispatched from Paris" },
  "nav_new": { "fr": "Nouveautés", "zh-TW": "新品上市", "en": "New Arrivals" },
  "nav_audio": { "fr": "Audio", "zh-TW": "音響系列", "en": "Audio" },
  "nav_home": { "fr": "Maison", "zh-TW": "家居生活", "en": "Home" },
  "nav_history": { "fr": "L'Histoire", "zh-TW": "品牌故事", "en": "Our Story" },
  "search_placeholder": { "fr": "Rechercher un produit...", "zh-TW": "搜尋商品...", "en": "Search for a product..." },
  "nav_cart": { "fr": "Panier", "zh-TW": "購物車", "en": "Cart" },
  "nav_login": { "fr": "Bonjour, Identifiez-vous", "zh-TW": "您好，請登入", "en": "Hello, Sign in" },
  "nav_returns_orders": { "fr": "Retours et Commandes", "zh-TW": "退貨與訂單", "en": "Returns & Orders" },
  "header_all_cats": { "fr": "Toutes nos catégories", "zh-TW": "全部分類", "en": "All Categories" },
  "header_account": { "fr": "Compte et listes", "zh-TW": "帳戶與清單", "en": "Account & Lists" },
  "header_returns_label": { "fr": "Retours", "zh-TW": "退貨", "en": "Returns" },
  "header_all_menu": { "fr": "Toutes", "zh-TW": "全部", "en": "All" },
  "breadcrumb_home": { "fr": "Accueil", "zh-TW": "首頁", "en": "Home" },
  "breadcrumb_cat": { "fr": "High-Tech & Audio", "zh-TW": "電子與音響", "en": "High-Tech & Audio" },

  // Hero
  "hero_collection": { "fr": "Collection Signature", "zh-TW": "經典系列", "en": "Signature Collection" },
  "hero_title": { "fr": "La puissance pure. L'élégance absolue.", "zh-TW": "純粹效能。絕對優雅。", "en": "Pure power. Absolute elegance." },
  "hero_subtitle": { "fr": "Découvrez le Lumina Station. Le summum de l'informatique française, garanti 5 ans pour une sérénité totale.", "zh-TW": "探索 Lumina Station。法國工藝的巔峰之作，隨附 5 年保固，讓您無後顧之憂。", "en": "Discover Lumina Station. The pinnacle of French computing, guaranteed for 5 years." },
  "hero_phone_desc": { "fr": "Sécurité Titan M3 et Photographie Computationnelle. L'alliance parfaite entre l'intelligence artificielle et le respect de votre vie privée.", "zh-TW": "Titan M3 安全晶片與運算攝影技術。人工智慧與隱私保護的完美結合，重新定義您的行動生活。", "en": "Titan M3 Security and Computational Photography. The perfect alliance between AI and privacy." },
  "hero_btn_discover": { "fr": "Découvrir la gamme", "zh-TW": "探索全系列", "en": "Discover the range" },
  "hero_btn_craft": { "fr": "Notre savoir-faire", "zh-TW": "我們的工藝", "en": "Our Craftsmanship" },
  "hero_badge_speed": { "fr": "Service Conciergerie • Installation Incluse", "zh-TW": "禮賓級服務 • 包含安裝", "en": "Concierge Service • Installation Included" },
  "warranty_badge_5y": { "fr": "Garantie 5 Ans Incluse", "zh-TW": "桌機專屬：五年免費保固", "en": "5-Year Warranty Included" },
  "warranty_badge_3y": { "fr": "Garantie 3 Ans Incluse", "zh-TW": "手機專屬：三年免費保固", "en": "3-Year Warranty Included" },

  // TrustBar
  "trust_delivery_title": { "fr": "Livraison Colissimo", "zh-TW": "Colissimo 配送", "en": "Colissimo Delivery" },
  "trust_delivery_desc": { "fr": "24h/48h avec suivi en France", "zh-TW": "法國境內 24/48 小時追蹤", "en": "24h/48h tracked in France" },
  "trust_payment_title": { "fr": "Paiement CB & 3x", "zh-TW": "信用卡 & 分期", "en": "Secure Payment" },
  "trust_payment_desc": { "fr": "Sécurisé SSL • Alma / Paypal", "zh-TW": "SSL 安全加密 • Alma / Paypal", "en": "Secure SSL • Alma / Paypal" },
  "trust_support_title": { "fr": "SAV & Installation", "zh-TW": "售後與安裝服務", "en": "Support & Installation" },
  "trust_support_desc": { "fr": "Support Technique basé à Paris", "zh-TW": "巴黎技術支援中心", "en": "Paris-based Tech Support" },
  "trust_return_title": { "fr": "Satisfait ou Remboursé", "zh-TW": "滿意保證", "en": "Satisfaction Guaranteed" },
  "trust_return_desc": { "fr": "30 jours • Étiquette prépayée", "zh-TW": "30天 • 附回郵標籤", "en": "30 days • Prepaid label" },

  // Products
  "prod_1_name": { "fr": "Lumina Station", "zh-TW": "Lumina Station", "en": "Lumina Station" },
  "prod_1_desc": { "fr": "Ordinateur Tout-en-un Pro", "zh-TW": "專業級一體成型電腦", "en": "Pro All-in-One Computer" },
  "prod_1_feat1": { "fr": "Écran 5K Retina 27 pouces.", "zh-TW": "27 吋 5K Retina 顯示器。", "en": "27-inch 5K Retina display." },
  "prod_1_feat2": { "fr": "Processeur Neural Quantum.", "zh-TW": "量子神經處理器。", "en": "Neural Quantum Processor." },
  "prod_1_feat3": { "fr": "Châssis aluminium unibody.", "zh-TW": "一體成型鋁合金機身。", "en": "Unibody aluminum chassis." },
  "prod_2_name": { "fr": "Lumina X Gen 2", "zh-TW": "Lumina X Gen 2", "en": "Lumina X Gen 2" },
  "prod_2_desc": { "fr": "Smartphone Sécurisé", "zh-TW": "頂級安全智慧手機", "en": "Secure Smartphone" },
  "prod_2_feat1": { "fr": "Puce de sécurité Titan M3.", "zh-TW": "Titan M3 安全晶片。", "en": "Titan M3 security chip." },
  "prod_2_feat2": { "fr": "Photographie computationnelle.", "zh-TW": "運算攝影技術。", "en": "Computational photography." },
  "prod_2_feat3": { "fr": "Autonomie 48 heures.", "zh-TW": "48 小時超長續航。", "en": "48-hour battery life." },
  "prod_3_name": { "fr": "Lumina Prestige", "zh-TW": "Lumina Prestige", "en": "Lumina Prestige" },
  "prod_3_desc": { "fr": "Casque à réduction de bruit", "zh-TW": "頂級降噪耳罩式耳機", "en": "Noise-cancelling headphones" },
  "prod_3_feat1": { "fr": "SILENCE ABSOLU: Réduction de bruit active -45dB.", "zh-TW": "絕對靜謐：主動降噪 -45dB。", "en": "ABSOLUTE SILENCE: Active noise cancellation -45dB." },
  "prod_3_feat2": { "fr": "Cuir pleine fleur français.", "zh-TW": "法國全粒面皮革。", "en": "French full-grain leather." },
  "prod_3_feat3": { "fr": "30h d'autonomie.", "zh-TW": "30小時超長續航。", "en": "30h battery life." },
  "prod_4_name": { "fr": "Lumina Chrono", "zh-TW": "Lumina Chrono", "en": "Lumina Chrono" },
  "prod_4_desc": { "fr": "Montre connectée Smart", "zh-TW": "智慧觸控手錶", "en": "Smart Touch Watch" },
  "prod_4_feat1": { "fr": "Écran AMOLED Tactile.", "zh-TW": "AMOLED 觸控螢幕。", "en": "AMOLED Touch Screen." },
  "prod_4_feat2": { "fr": "Suivi santé (ECG, O2).", "zh-TW": "健康追蹤 (ECG, 血氧)。", "en": "Health tracking (ECG, O2)." },
  "prod_4_feat3": { "fr": "Verre saphir inrayable.", "zh-TW": "藍寶石防刮鏡面。", "en": "Scratch-resistant sapphire glass." },
  "prod_5_name": { "fr": "Lumina Pad Pro 13", "zh-TW": "Lumina Pad Pro 13", "en": "Lumina Pad Pro 13" },
  "prod_5_desc": { "fr": "Tablette de création Pro", "zh-TW": "專業級繪圖平板電腦", "en": "Pro Creation Tablet" },
  "prod_5_feat1": { "fr": "Écran OLED Ultra-Motion 120Hz.", "zh-TW": "120Hz OLED 超流暢顯示器。", "en": "120Hz Ultra-Motion OLED display." },
  "prod_5_feat2": { "fr": "Puce M-Ultra Graphique.", "zh-TW": "M-Ultra 繪圖處理器。", "en": "M-Ultra Graphics Chip." },
  "prod_5_feat3": { "fr": "Support stylet magnétique.", "zh-TW": "磁吸式專業手寫筆支援。", "en": "Magnetic stylus support." },
  "prod_6_name": { "fr": "Lumina Lens", "zh-TW": "Lumina Lens", "en": "Lumina Lens" },
  "prod_6_desc": { "fr": "Appareil photo instantané", "zh-TW": "復古拍立得相機", "en": "Instant Camera" },
  "prod_6_feat1": { "fr": "Objectif en verre f/2.0.", "zh-TW": "f/2.0 大光圈玻璃鏡頭。", "en": "Glass f/2.0 lens." },
  "prod_6_feat2": { "fr": "Flash automatique intelligent.", "zh-TW": "智慧自動閃光燈。", "en": "Smart automatic flash." },
  "prod_6_feat3": { "fr": "Mode double exposition.", "zh-TW": "重曝創意模式。", "en": "Double exposure mode." },

  // Collection
  "collection_title": { "fr": "Nos Produits Phares", "zh-TW": "精選系列", "en": "Featured Products" },
  "collection_view_product": { "fr": "Voir le produit", "zh-TW": "查看詳情", "en": "View Product" },
  "filter_all": { "fr": "Tout voir", "zh-TW": "全部商品", "en": "View All" },
  "filter_audio": { "fr": "Audio & Son", "zh-TW": "音響與耳機", "en": "Audio & Sound" },
  "filter_lifestyle": { "fr": "Lifestyle", "zh-TW": "生活風格", "en": "Lifestyle" },
  "filter_tech": { "fr": "High-Tech", "zh-TW": "科技配件", "en": "High-Tech" },

  // Showroom
  "showroom_loc": { "fr": "Showroom Paris 8e", "zh-TW": "巴黎第八區旗艦店", "en": "Paris 8th Showroom" },
  "showroom_title": { "fr": "Vivez l'Expérience Lumina en Boutique", "zh-TW": "親臨店內體驗 Lumina 魅力", "en": "Experience Lumina In-Store" },
  "showroom_subtitle": { "fr": "Découvrez nos dernières innovations dans un cadre d'exception au cœur de Paris. Essayez nos produits et recevez des conseils d'experts.", "zh-TW": "在巴黎市中心的奢華空間中探索我們的最新科技。現場試用產品，並獲得專家的專業建議。", "en": "Discover our latest innovations in an exceptional setting in the heart of Paris. Try our products and get expert advice." },
  "showroom_btn": { "fr": "Trouver une boutique", "zh-TW": "尋找鄰近門市", "en": "Find a Store" },

  // GDPR
  "gdpr_title": { "fr": "Respect de votre vie privée", "zh-TW": "尊重您的隱私", "en": "Privacy Respect" },
  "gdpr_desc": { "fr": "Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic.", "zh-TW": "我們使用 Cookie 來提升您的體驗並分析流量。", "en": "We use cookies to improve your experience and analyze our traffic." },
  "gdpr_link": { "fr": "En savoir plus", "zh-TW": "了解更多", "en": "Learn more" },
  "gdpr_settings": { "fr": "Paramètres", "zh-TW": "設定", "en": "Settings" },
  "gdpr_accept": { "fr": "Accepter tout", "zh-TW": "全部接受", "en": "Accept all" },

  // Reviews
  "reviews_title": { "fr": "Ce que nos clients disent", "zh-TW": "顧客真實回饋", "en": "What our customers say" },
  "reviews_subtitle": { "fr": "L'excellence au service de plus de 50 000 clients passionnés.", "zh-TW": "卓越品質已獲得超過 50,000 名科技愛好者的肯定。", "en": "Excellence serving over 50,000 passionate customers." },
  "reviews_verified": { "fr": "Achat vérifié", "zh-TW": "已驗證購買", "en": "Verified Purchase" },
  "review_1_text": { "fr": "Une qualité de finition incroyable. Le design minimaliste s'intègre parfaitement dans mon bureau.", "zh-TW": "令人驚嘆的工藝細節。極簡設計完美融入我的辦公空間。", "en": "Incredible finish quality. The minimalist design fits perfectly in my office." },
  "review_2_text": { "fr": "Le service après-vente à Paris est exceptionnel. On sent l'expertise et la proximité.", "zh-TW": "位於巴黎的售後服務非常出色，能感受到專業度與親切感。", "en": "The Paris after-sales service is exceptional. You feel the expertise and proximity." },
  "review_3_text": { "fr": "Enfin une marque qui allie performance brute et élégance sans compromis.", "zh-TW": "終於有一個品牌能同時兼顧頂級效能與不妥協的優雅美學。", "en": "Finally a brand that combines raw performance and uncompromising elegance." },

  // Strategy Table
  "table_title": { "fr": "Notre Stratégie de Transcréation", "zh-TW": "在地化策略剖析", "en": "Transcreation Strategy" },
  "table_subtitle": { "fr": "Comment nous adaptons l'efficacité d'Amazon à l'élégance française.", "zh-TW": "我們如何將 Amazon 的轉換效率轉化為法式優雅。", "en": "How we adapt Amazon's efficiency to French elegance." },
  "table_col_element": { "fr": "Élément", "zh-TW": "設計元素", "en": "Element" },
  "table_col_original": { "fr": "Original (US/EN)", "zh-TW": "原始文案 (英文)", "en": "Original (US/EN)" },
  "table_col_french": { "fr": "Version Lumina", "zh-TW": "在地化轉換", "en": "Lumina Version" },
  "table_col_rationale": { "fr": "Justification Stratégique", "zh-TW": "策略考量", "en": "Strategic Rationale" },
  "rationale_warranty": { "fr": "Augmente la confiance pour les produits haut de gamme.", "zh-TW": "針對高單價商品建立長期信任感。", "en": "Increases trust for high-end products." },
  "rationale_shipping": { "fr": "Élimine la peur du 'Dropshipping'.", "zh-TW": "消除對跨境代發貨（Dropshipping）的不信任感。", "en": "Eliminates 'Dropshipping' fear." },
  "rationale_cta": { "fr": "Utilise des verbes d'action plus nobles.", "zh-TW": "使用更具質感與層次的動作動詞。", "en": "Uses more noble action verbs." },
  "rationale_support": { "fr": "Garantit une présence locale rassurante.", "zh-TW": "提供令人安心的在地技術支援承諾。", "en": "Guarantees a reassuring local presence." },
  "rationale_desc": { "fr": "Vend le rêve avant les spécifications.", "zh-TW": "先銷售夢想與感官體驗，再談技術規格。", "en": "Sells the dream before the specs." },

  // Footer
  "footer_tagline": { "fr": "L'harmonie parfaite entre technologie de pointe et design intemporel.", "zh-TW": "尖端科技與永恆設計的完美和諧。", "en": "The perfect harmony between cutting-edge tech and timeless design." },
  "footer_help": { "fr": "Besoin d'aide ?", "zh-TW": "需要協助？", "en": "Need Help?" },
  "footer_legal": { "fr": "Légal", "zh-TW": "法律條款", "en": "Legal" },
  "footer_newsletter_title": { "fr": "Restez inspiré", "zh-TW": "掌握最新動態", "en": "Stay Inspired" },
  "footer_newsletter_desc": { "fr": "Inscrivez-vous pour recevoir nos actualités exclusives.", "zh-TW": "訂閱我們的電子報，獲取獨家優惠與新品資訊。", "en": "Subscribe to receive our exclusive updates." },
  "footer_newsletter_placeholder": { "fr": "Votre email", "zh-TW": "您的電子郵件", "en": "Your email" },
  "footer_rights": { "fr": "Tous droits réservés.", "zh-TW": "版權所有。", "en": "All rights reserved." },

  // ChatWidget
  "chat_trigger": { "fr": "Besoin d'aide ?", "zh-TW": "需要協助嗎？", "en": "Need help?" },
  "chat_placeholder": { "fr": "Écrivez votre message...", "zh-TW": "輸入您的訊息...", "en": "Type your message..." },
  "chat_btn_view_product": { "fr": "Voir ce produit", "zh-TW": "查看此商品", "en": "View this product" },
  "chat_welcome_intro": { "fr": "Bonjour ! Je suis Antoine. 👋", "zh-TW": "您好！我是 Antoine。👋", "en": "Hello! I'm Antoine. 👋" },
  "chat_welcome_msg": { "fr": "Je suis à Paris. Comment puis-je vous aider ?", "zh-TW": "我在巴黎。請問需要協助挑選設備嗎？", "en": "I'm in Paris. How can I help you?" },
  "chat_reply_shipping": { "fr": "Notre équipe est basée à Paris. Chaque commande est expédiée via Colissimo Officiel.", "zh-TW": "我們的物流與客服團隊就在巴黎。所有訂單均透過 Colissimo 官方物流發貨。", "en": "Our team is based in Paris. Every order is shipped via Official Colissimo." },
  "chat_reply_return_detailed": { "fr": "Vous disposez de 30 jours pour changer d'avis avec une étiquette de retour prépayée.", "zh-TW": "您享有 30 天鑑賞期，並提供預付退貨標籤，退貨簡單便捷。", "en": "You have 30 days to change your mind with a prepaid return label." },
  "chat_reply_recommend_tablet": { "fr": "Le Lumina Pad Pro est parfait pour la création nomade.", "zh-TW": "Lumina Pad Pro 非常適合行動創作，是我們的熱門推薦。", "en": "The Lumina Pad Pro is perfect for mobile creation." },
  "chat_reply_recommend_headphones": { "fr": "Nos casques Prestige offrent une réduction de bruit de -45dB.", "zh-TW": "我們的 Prestige 耳機提供高達 -45dB 的頂級降噪體驗。", "en": "Our Prestige headphones offer -45dB noise cancellation." },
  "chat_reply_default": { "fr": "C'est une excellente question ! Laissez-moi vérifier cela pour vous.", "zh-TW": "這是一個很好的問題！讓我為您確認一下細節。", "en": "That's a great question! Let me check that for you." },
  "product_verified_badge": { "fr": "Article Vérifié", "zh-TW": "官方正品驗證", "en": "Verified Item" },
  "transaction_secure": { "fr": "Transaction sécurisée", "zh-TW": "安全交易保障", "en": "Secure Transaction" },
  "ships_from_label": { "fr": "Expédié par", "zh-TW": "發貨地", "en": "Ships from" },
  "sold_by_label": { "fr": "Vendu par", "zh-TW": "銷售商家", "en": "Sold by" },
  "merchant_name": { "fr": "Lumina Tech France", "zh-TW": "Lumina Tech 法國官網", "en": "Lumina Tech France" },
  "stock_in_stock": { "fr": "En Stock", "zh-TW": "庫存充足", "en": "In Stock" },
  "location_label": { "fr": "Livrer à Paris", "zh-TW": "配送至 巴黎", "en": "Deliver to Paris" },
  "delivery_free_bold": { "fr": "Livraison GRATUITE", "zh-TW": "免運費", "en": "FREE Delivery" },
  "delivery_date": { "fr": "le Mardi 24 Mai", "zh-TW": "5月24日 (星期二)", "en": "Tuesday, May 24" },
  "checkout_title": { "fr": "Finaliser la commande", "zh-TW": "結帳付款", "en": "Complete Checkout" },
  "checkout_summary": { "fr": "Résumé de l'achat", "zh-TW": "購買清單", "en": "Purchase Summary" },
  "checkout_shipping_address": { "fr": "Adresse de livraison", "zh-TW": "配送地址", "en": "Shipping Address" },
  "checkout_payment": { "fr": "Moyen de paiement", "zh-TW": "付款方式", "en": "Payment Method" },
  "checkout_pay_btn": { "fr": "Payer maintenant", "zh-TW": "立即付款", "en": "Pay Now" },
  "checkout_processing": { "fr": "Traitement de votre commande...", "zh-TW": "訂單處理中...", "en": "Processing order..." },
  "checkout_success_title": { "fr": "Merci pour votre achat !", "zh-TW": "感謝您的購買！", "en": "Thank you for your purchase!" },
  "checkout_success_desc": { "fr": "Votre commande a été confirmée. Vous recevrez un email de confirmation sous peu.", "zh-TW": "您的訂單已確認。我們將很快發送確認電子郵件給您。", "en": "Your order has been confirmed. You will receive a confirmation email shortly." },
  "checkout_order_num": { "fr": "Numéro de commande", "zh-TW": "訂單編號", "en": "Order Number" },
  "checkout_track_order": { "fr": "Suivre mon colis", "zh-TW": "追蹤我的包裹", "en": "Track my package" },
  "checkout_continue": { "fr": "Continuer mes achats", "zh-TW": "繼續購物", "en": "Continue shopping" },
  "track_header": { "fr": "Suivi de Colis", "zh-TW": "包裹追蹤", "en": "Package Tracking" },
  "track_step_1": { "fr": "Commande confirmée", "zh-TW": "訂單已確認", "en": "Order confirmed" },
  "track_step_2": { "fr": "Préparation en cours", "zh-TW": "商品準備中", "en": "Preparing shipment" },
  "track_step_3": { "fr": "En cours de livraison", "zh-TW": "運送中", "en": "In transit" },
  "track_step_4": { "fr": "Livré", "zh-TW": "已送達", "en": "Delivered" },
  "track_eta_label": { "fr": "Arrivée prévue", "zh-TW": "預計送達日期", "en": "Estimated arrival" },
  "track_eta_date": { "fr": "24 Mai 2024", "zh-TW": "2024年5月24日", "en": "May 24, 2024" },
  "product_title": { "fr": "Casque Lumina Prestige", "zh-TW": "Lumina Prestige 旗艦耳機", "en": "Lumina Prestige Headphones" },
  "product_feat_1": { "fr": "Réduction de bruit active adaptative.", "zh-TW": "自適應主動降噪技術。", "en": "Adaptive active noise cancellation." },
  "product_feat_2": { "fr": "Audio spatial personnalisé.", "zh-TW": "個人化空間音訊體驗。", "en": "Personalized spatial audio." },
  "product_feat_3": { "fr": "30 heures d'autonomie.", "zh-TW": "30 小時超長續航力。", "en": "30 hours of battery life." },
  "product_feat_4": { "fr": "Cuir de haute qualité.", "zh-TW": "嚴選頂級皮革材質。", "en": "High-quality leather." },
  "product_warranty_title": { "fr": "2 Ans de Protection Incluse", "zh-TW": "包含 2 年原廠保固", "en": "2 Years Protection Included" },
  "product_add_cart": { "fr": "Ajouter au panier", "zh-TW": "加入購物車", "en": "Add to Cart" },
  "product_buy_now": { "fr": "Acheter maintenant", "zh-TW": "立即購買", "en": "Buy Now" },
  "added_to_cart": { "fr": "Ajouté au panier", "zh-TW": "已加入購物車", "en": "Added to Cart" },
  "product_reviews": { "fr": "Commentaires clients", "zh-TW": "顧客評論", "en": "Customer Reviews" },
  "product_title_suffix": { "fr": "Produit Premium", "zh-TW": "旗艦產品", "en": "Premium Product" },
  "product_price_vat": { "fr": "TVA incluse", "zh-TW": "含稅價", "en": "VAT included" },
  "policy_return_short": { "fr": "Retours 30 jours", "zh-TW": "30 天免費退貨", "en": "30-day returns" },
  "product_feat_header": { "fr": "Points Forts", "zh-TW": "產品亮點", "en": "Highlights" },
  "product_bestseller": { "fr": "Meilleure vente", "zh-TW": "熱銷第一", "en": "Best Seller" }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh-TW');
  const t = (key: string) => translations[key]?.[language] || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
