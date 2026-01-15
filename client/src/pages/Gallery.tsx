import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Heart, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Sample artwork data
const artworks = [
  { id: 1, title: "静寂の庭", titleEn: "Garden of Silence", artist: "山田花子", medium: "油彩", price: 180000, status: "available", featured: true },
  { id: 2, title: "月光", titleEn: "Moonlight", artist: "佐藤太郎", medium: "日本画", price: 250000, status: "available", featured: true },
  { id: 3, title: "波紋", titleEn: "Ripples", artist: "鈴木美咲", medium: "陶芸", price: 85000, status: "available", featured: false },
  { id: 4, title: "風の記憶", titleEn: "Memory of Wind", artist: "田中誠", medium: "彫刻", price: 320000, status: "sold", featured: false },
  { id: 5, title: "朝霧", titleEn: "Morning Mist", artist: "高橋由美", medium: "水彩", price: 120000, status: "available", featured: true },
  { id: 6, title: "七宝の輝き", titleEn: "Cloisonné Brilliance", artist: "伊藤健一", medium: "七宝焼き", price: 95000, status: "available", featured: false },
  { id: 7, title: "夜想曲", titleEn: "Nocturne", artist: "渡辺真理", medium: "油彩", price: 200000, status: "reserved", featured: false },
  { id: 8, title: "光と影", titleEn: "Light and Shadow", artist: "中村優子", medium: "写真", price: 75000, status: "available", featured: false },
];

const mediums = ["すべて", "油彩", "日本画", "水彩", "陶芸", "彫刻", "七宝焼き", "写真"];

export default function Gallery() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedium, setSelectedMedium] = useState(language === "ja" ? "すべて" : "All");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filteredArtworks = artworks.filter((artwork) => {
    const matchesSearch = 
      artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMedium = selectedMedium === "すべて" || artwork.medium === selectedMedium;
    const matchesAvailability = !showAvailableOnly || artwork.status === "available";
    return matchesSearch && matchesMedium && matchesAvailability;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge variant="default">{language === "ja" ? "販売中" : "Available"}</Badge>;
      case "sold":
        return <Badge variant="secondary">{language === "ja" ? "売約済" : "Sold"}</Badge>;
      case "reserved":
        return <Badge variant="outline">{language === "ja" ? "予約中" : "Reserved"}</Badge>;
      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("gallery.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {language === "ja" 
                ? "歓喜ラボに集うアーティストたちの作品をご覧ください。絵画、陶芸、七宝焼きなど、多様な表現をお楽しみいただけます。"
                : "Explore artworks by artists gathered at Kanki Lab. Enjoy diverse expressions including paintings, ceramics, cloisonné, and more."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b">
        <div className="container">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={language === "ja" ? "作品名・アーティスト名で検索" : "Search by title or artist"}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Medium Filter */}
            <Select value={selectedMedium} onValueChange={setSelectedMedium}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="カテゴリ" />
              </SelectTrigger>
              <SelectContent>
                {mediums.map((medium) => (
                  <SelectItem key={medium} value={medium}>{medium}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Available Only */}
            <Button
              variant={showAvailableOnly ? "default" : "outline"}
              onClick={() => setShowAvailableOnly(!showAvailableOnly)}
            >
              販売中のみ
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="container">
          {filteredArtworks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">該当する作品が見つかりませんでした</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredArtworks.map((artwork) => (
                <Link key={artwork.id} href={`/gallery/${artwork.id}`}>
                  <Card className="h-full hover-lift cursor-pointer group overflow-hidden">
                    {/* Image */}
                    <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl text-muted-foreground/30">🎨</span>
                      </div>
                      {artwork.featured && (
                        <Badge className="absolute top-2 left-2" variant="default">
                          Featured
                        </Badge>
                      )}
                      <div className="absolute top-2 right-2">
                        {getStatusBadge(artwork.status)}
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <Button size="icon" variant="secondary">
                          <Heart className="h-4 w-4" />
                        </Button>
                        {artwork.status === "available" && (
                          <Button size="icon" variant="secondary">
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-1">
                        {artwork.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">{artwork.artist}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">{artwork.medium}</Badge>
                        <p className="font-semibold">
                          ¥{artwork.price.toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Artist CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">アーティストの方へ</h2>
            <p className="text-muted-foreground mb-6">
              歓喜ラボでは、アーティストの作品展示・販売をサポートしています。
              オンラインギャラリーへの出品、実地での展示、VR展示など、
              様々な形であなたの作品を世界に届けるお手伝いをします。
            </p>
            <Button asChild>
              <Link href="/contact">出品について相談する</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
