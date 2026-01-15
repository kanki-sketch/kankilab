import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "ja" | "en" | "zh";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  zh: {
    // Navigation
    "nav.home": "首页",
    
    // Home description
    "home.description": "歡喜實驗室依偎著千葉極樂寺的寧靜，\n是表達如故事般相遇的地方。\n\n無論專業人士還是業餘愛好者，\n都能跨越界限，站在同一股創意之流中，\n將自己的光芒化為形體，傳遞給世界。\n\n這是支撐著這種靜謐循環的空間。",
    "nav.spaces": "空间",
    "nav.workshops": "工坊体验",
    "nav.gallery": "画廊",
    "nav.vr": "VR游览",
    "nav.exhibitions": "展览",
    "nav.events": "活动",
    "nav.contact": "联系我们",
    
    // Home page
    "home.title": "欢喜实验室",
    "home.subtitle": "Kanki Lab",
    "home.tagline": "将艺术与科技，\n融合为一种创造。",
    "home.tagline.en": "We bring art and technology together\nas a single form of creation.",
    "home.cta.spaces": "查看空间",
    "home.cta.vr": "体验VR游览",
    
    // Common
    "common.loading": "加载中...",
    "common.error": "发生错误",
    "common.submit": "提交",
    "common.cancel": "取消",
    "common.close": "关闭",
    "common.save": "保存",
    "common.edit": "编辑",
    "common.delete": "删除",
    "common.view": "查看详情",
    "common.back": "返回",
    "common.reserve": "预约",
    "common.book": "预订",
    "common.inquire": "咨询",
    "common.purchase": "购买",
    "common.price": "价格",
    "common.capacity": "容量",
    "common.duration": "时长",
    "common.location": "地点",
    "common.available": "可用",
    "common.unavailable": "不可用",
    
    // Spaces
    "spaces.title": "空间列表",
    "spaces.subtitle": "极乐寺和京都的创意空间",
    "spaces.gokurakuji": "极乐寺",
    "spaces.kyoto": "京都秋云工房",
    "spaces.details": "空间详情",
    "spaces.availability": "可预约日期",
    "spaces.features": "设施特点",
    "spaces.reserve": "预约此空间",
    
    // Workshops
    "workshops.title": "工坊体验",
    "workshops.subtitle": "体验传统工艺",
    "workshops.shippo": "景泰蓝",
    "workshops.etsuke": "陶瓷绘画",
    "workshops.pate": "玻璃艺术",
    "workshops.details": "体验详情",
    "workshops.book": "预订此体验",
    "workshops.participants": "参加人数",
    
    // Gallery
    "gallery.title": "画廊",
    "gallery.subtitle": "艺术家与作品",
    "gallery.artist": "艺术家",
    "gallery.artwork": "作品",
    "gallery.details": "作品详情",
    "gallery.inquire": "咨询此作品",
    "gallery.purchase": "购买",
    "gallery.sold": "已售出",
    "gallery.available": "在售",
    
    // VR Tour
    "vr.title": "VR游览",
    "vr.subtitle": "沉浸式虚拟体验",
    "vr.59rakuji": "59 极乐寺",
    "vr.description": "体验极乐寺的沉浸式VR/AR游览",
    "vr.start": "开始VR体验",
    "vr.features": "特点",
    
    // Exhibitions
    "exhibitions.title": "展览",
    "exhibitions.subtitle": "在线AR策展与虚拟展示",
    "exhibitions.current": "当前展览",
    "exhibitions.upcoming": "即将开展",
    "exhibitions.past": "历史展览",
    "exhibitions.details": "展览详情",
    "exhibitions.view": "查看展览",
    
    // Events
    "events.title": "活动",
    "events.subtitle": "空间租赁与活动承办",
    "events.rental": "空间租赁",
    "events.hosting": "活动承办",
    "events.photography": "拍摄服务",
    "events.talks": "讲座与对话",
    "events.inquire": "咨询此服务",
    
    // Contact
    "contact.title": "联系我们",
    "contact.subtitle": "有任何问题请随时联系",
    "contact.name": "姓名",
    "contact.email": "邮箱",
    "contact.subject": "主题",
    "contact.message": "留言",
    "contact.send": "发送留言",
    "contact.success": "留言已发送！我们会尽快回复您。",
    "contact.error": "发送失败，请稍后再试。",
  },
  ja: {
    // Navigation
    "nav.home": "ホーム",
    
    // Home description
    "home.description": "歓喜ラボは、千葉・極楽寺の静けさに寄り添いながら、\n表現が物語のように巡り合うための場所です。\n\nプロもアマチュアも、\n境界を越えてひとつの流れの中に立ち、\n自らの光を形にし、世界へ届けていく。\n\nそんな静かな循環を支えるスペースです。",
    "nav.spaces": "スペース",
    "nav.workshops": "工房体験",
    "nav.gallery": "ギャラリー",
    "nav.vr": "VRツアー",
    "nav.exhibitions": "展覧会",
    "nav.events": "イベント",
    "nav.contact": "お問い合わせ",
    
    // Home page
    "home.title": "歓喜ラボ",
    "home.subtitle": "Kanki Lab",
    "home.tagline": "アートとテクノロジーを、\nひとつの創造として結び合わせる。",
    "home.tagline.en": "We bring art and technology together\nas a single form of creation.",
    "home.cta.spaces": "スペースを見る",
    "home.cta.vr": "VRツアーを体験",
    
    // Common
    "common.loading": "読み込み中...",
    "common.error": "エラーが発生しました",
    "common.submit": "送信",
    "common.cancel": "キャンセル",
    "common.close": "閉じる",
    "common.save": "保存",
    "common.edit": "編集",
    "common.delete": "削除",
    "common.view": "詳細を見る",
    "common.back": "戻る",
    "common.reserve": "予約する",
    "common.book": "予約",
    "common.inquire": "お問い合わせ",
    "common.purchase": "購入する",
    "common.price": "料金",
    "common.capacity": "定員",
    "common.duration": "所要時間",
    "common.location": "場所",
    "common.available": "利用可能",
    "common.unavailable": "利用不可",
    
    // Spaces
    "spaces.title": "スペース一覧",
    "spaces.subtitle": "極楽寺と京都の創造空間",
    "spaces.gokurakuji": "極楽寺",
    "spaces.kyoto": "京都秋雲工房",
    "spaces.details": "スペース詳細",
    "spaces.availability": "予約可能日",
    "spaces.features": "設備・特徴",
    "spaces.reserve": "このスペースを予約",
    
    // Workshops
    "workshops.title": "工房体験",
    "workshops.subtitle": "伝統工芸を体験する",
    "workshops.shippo": "七宝焼",
    "workshops.etsuke": "絵付け",
    "workshops.pate": "パート・ド・ヴェール",
    "workshops.details": "体験詳細",
    "workshops.book": "この体験を予約",
    "workshops.participants": "参加人数",
    
    // Gallery
    "gallery.title": "ギャラリー",
    "gallery.subtitle": "アーティストと作品",
    "gallery.artist": "アーティスト",
    "gallery.artwork": "作品",
    "gallery.details": "作品詳細",
    "gallery.inquire": "作品について問い合わせる",
    "gallery.purchase": "購入する",
    "gallery.sold": "売約済み",
    "gallery.available": "販売中",
    
    // VR Tour
    "vr.title": "VRツアー",
    "vr.subtitle": "沈浸型バーチャル体験",
    "vr.59rakuji": "59 極楽寺",
    "vr.description": "極楽寺の沈浸型VR/ARツアーを体験",
    "vr.start": "VR体験を始める",
    "vr.features": "特徴",
    
    // Exhibitions
    "exhibitions.title": "展覧会",
    "exhibitions.subtitle": "オンラインAR策展とバーチャル展示",
    "exhibitions.current": "現在開催中",
    "exhibitions.upcoming": "開催予定",
    "exhibitions.past": "過去の展覧会",
    "exhibitions.details": "展覧会詳細",
    "exhibitions.view": "展覧会を見る",
    
    // Events
    "events.title": "イベント",
    "events.subtitle": "スペースレンタルとイベント承辨",
    "events.rental": "スペースレンタル",
    "events.hosting": "イベント承辨",
    "events.photography": "撮影サービス",
    "events.talks": "トークイベント",
    "events.inquire": "このサービスについて問い合わせる",
    
    // Contact
    "contact.title": "お問い合わせ",
    "contact.subtitle": "ご不明な点があればお気軽にお問い合わせください",
    "contact.name": "お名前",
    "contact.email": "メールアドレス",
    "contact.subject": "件名",
    "contact.message": "お問い合わせ内容",
    "contact.send": "送信する",
    "contact.success": "お問い合わせを送信しました！後ほどご連絡いたします。",
    "contact.error": "送信に失敗しました。もう一度お試しください。",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    
    // Home description
    "home.description": "Kanki Lab is a place where expression meets like stories,\nembodied in the quietness of Gokurakuji, Chiba.\n\nBoth professionals and amateurs\nstand together in a single creative flow,\ntranscending boundaries,\nshaping their light into form,\nand sharing it with the world.\n\nIt is a space that supports this quiet circulation.",
    "nav.spaces": "Spaces",
    "nav.workshops": "Workshops",
    "nav.gallery": "Gallery",
    "nav.vr": "VR Tour",
    "nav.exhibitions": "Exhibitions",
    "nav.events": "Events",
    "nav.contact": "Contact",
    
    // Home page
    "home.title": "歓喜ラボ",
    "home.subtitle": "Kanki Lab",
    "home.tagline": "We bring art and technology together\nas a single form of creation.",
    "home.tagline.en": "",
    "home.cta.spaces": "View Spaces",
    "home.cta.vr": "Experience VR Tour",
    
    // Common
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.submit": "Submit",
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.save": "Save",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.view": "View Details",
    "common.back": "Back",
    "common.reserve": "Reserve",
    "common.book": "Book",
    "common.inquire": "Inquire",
    "common.purchase": "Purchase",
    "common.price": "Price",
    "common.capacity": "Capacity",
    "common.duration": "Duration",
    "common.location": "Location",
    "common.available": "Available",
    "common.unavailable": "Unavailable",
    
    // Spaces
    "spaces.title": "Spaces",
    "spaces.subtitle": "Creative Spaces in Gokurakuji & Kyoto",
    "spaces.gokurakuji": "Gokurakuji",
    "spaces.kyoto": "Kyoto Shuun Studio",
    "spaces.details": "Space Details",
    "spaces.availability": "Availability",
    "spaces.features": "Features & Amenities",
    "spaces.reserve": "Reserve This Space",
    
    // Workshops
    "workshops.title": "Workshops",
    "workshops.subtitle": "Experience Traditional Crafts",
    "workshops.shippo": "Cloisonné",
    "workshops.etsuke": "Ceramic Painting",
    "workshops.pate": "Pâte de Verre",
    "workshops.details": "Workshop Details",
    "workshops.book": "Book This Workshop",
    "workshops.participants": "Participants",
    
    // Gallery
    "gallery.title": "Gallery",
    "gallery.subtitle": "Artists & Artworks",
    "gallery.artist": "Artist",
    "gallery.artwork": "Artwork",
    "gallery.details": "Artwork Details",
    "gallery.inquire": "Inquire About This Artwork",
    "gallery.purchase": "Purchase",
    "gallery.sold": "Sold",
    "gallery.available": "Available",
    
    // VR Tour
    "vr.title": "VR Tour",
    "vr.subtitle": "Immersive Virtual Experience",
    "vr.59rakuji": "59 Rakuji",
    "vr.description": "Experience the immersive VR/AR tour of Gokurakuji",
    "vr.start": "Start VR Experience",
    "vr.features": "Features",
    
    // Exhibitions
    "exhibitions.title": "Exhibitions",
    "exhibitions.subtitle": "Online AR Curation & Virtual Displays",
    "exhibitions.current": "Current Exhibitions",
    "exhibitions.upcoming": "Upcoming",
    "exhibitions.past": "Past Exhibitions",
    "exhibitions.details": "Exhibition Details",
    "exhibitions.view": "View Exhibition",
    
    // Events
    "events.title": "Events",
    "events.subtitle": "Space Rental & Event Hosting",
    "events.rental": "Space Rental",
    "events.hosting": "Event Hosting",
    "events.photography": "Photography Services",
    "events.talks": "Talk Events",
    "events.inquire": "Inquire About This Service",
    
    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Feel free to reach out with any questions",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.success": "Message sent! We'll get back to you soon.",
    "contact.error": "Failed to send. Please try again.",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("kankilab-language");
    return (saved === "en" || saved === "ja" || saved === "zh") ? saved : "ja";
  });

  useEffect(() => {
    localStorage.setItem("kankilab-language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
