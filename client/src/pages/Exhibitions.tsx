import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, ExternalLink, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const exhibitions = [
  {
    id: 1,
    title: "光と影の対話",
    titleEn: "Dialogue of Light and Shadow",
    type: "hybrid",
    status: "ongoing",
    startDate: "2025-01-10",
    endDate: "2025-02-28",
    location: "59 Rakuji Space A",
    description: "光と影をテーマにした5人のアーティストによるグループ展。絵画、写真、インスタレーションなど多様な表現を展示。",
    vrTourUrl: "https://kankilab.com/59-rakuji",
    artists: ["山田花子", "佐藤太郎", "高橋由美", "渡辺真理", "中村優子"],
  },
  {
    id: 2,
    title: "伝統と革新",
    titleEn: "Tradition and Innovation",
    type: "online",
    status: "upcoming",
    startDate: "2025-03-01",
    endDate: "2025-04-30",
    location: "オンライン（VR展示）",
    description: "伝統工芸の技法を現代アートに昇華させた作品群。七宝焼き、陶芸、ガラス工芸の新しい可能性を探る。",
    vrTourUrl: null,
    artists: ["伊藤健一", "鈴木美咲"],
  },
  {
    id: 3,
    title: "自然の記憶",
    titleEn: "Memory of Nature",
    type: "offline",
    status: "past",
    startDate: "2024-10-01",
    endDate: "2024-12-15",
    location: "59 Rakuji Space A, B",
    description: "自然をテーマにした絵画と彫刻の展覧会。日本の四季と自然の美しさを表現した作品を展示。",
    vrTourUrl: "https://kankilab.com/59-rakuji",
    artists: ["田中誠", "高橋由美"],
  },
];
export default function Exhibitions() {
  const { t } = useLanguage();
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ongoing":
        return <Badge variant="default">開催中</Badge>;
      case "upcoming":
        return <Badge variant="secondary">近日開催</Badge>;
      case "past":
        return <Badge variant="outline">終了</Badge>;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "online":
        return <Badge variant="outline">オンライン</Badge>;
      case "offline":
        return <Badge variant="outline">実地開催</Badge>;
      case "hybrid":
        return <Badge variant="outline">ハイブリッド</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" });
  };

  const ongoingExhibitions = exhibitions.filter(e => e.status === "ongoing");
  const upcomingExhibitions = exhibitions.filter(e => e.status === "upcoming");
  const pastExhibitions = exhibitions.filter(e => e.status === "past");

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("exhibitions.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {t("exhibitions.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Current Exhibition Highlight */}
      {ongoingExhibitions.length > 0 && (
        <section className="py-12">
          <div className="container">
            <h2 className="text-2xl font-bold mb-6">{t("exhibitions.current")}</h2>
            {ongoingExhibitions.map((exhibition) => (
              <Card key={exhibition.id} className="overflow-hidden">
                <div className="grid md:grid-cols-[400px_1fr]">
                  <div className="aspect-[4/3] md:aspect-auto bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <span className="text-6xl">🎨</span>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {getStatusBadge(exhibition.status)}
                      {getTypeBadge(exhibition.type)}
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{exhibition.title}</h3>
                    <p className="text-muted-foreground mb-4">{exhibition.titleEn}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(exhibition.startDate)} - {formatDate(exhibition.endDate)}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exhibition.location}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{exhibition.description}</p>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">参加アーティスト</p>
                      <div className="flex flex-wrap gap-2">
                        {exhibition.artists.map((artist) => (
                          <Badge key={artist} variant="secondary">{artist}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {exhibition.vrTourUrl && (
                        <Button asChild>
                          <a href={exhibition.vrTourUrl} target="_blank" rel="noopener noreferrer">
                            VRで見る
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      <Button variant="outline" asChild>
                        <Link href="/contact">お問い合わせ</Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* All Exhibitions */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <Tabs defaultValue="upcoming">
            <TabsList className="mb-6">
              <TabsTrigger value="upcoming">近日開催</TabsTrigger>
              <TabsTrigger value="past">過去の展覧会</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming">
              {upcomingExhibitions.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  現在予定されている展覧会はありません
                </p>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {upcomingExhibitions.map((exhibition) => (
                    <Card key={exhibition.id} className="hover-lift">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {getStatusBadge(exhibition.status)}
                          {getTypeBadge(exhibition.type)}
                        </div>
                        <h3 className="text-xl font-bold mb-1">{exhibition.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{exhibition.titleEn}</p>
                        
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(exhibition.startDate)} -
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {exhibition.location}
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {exhibition.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="past">
              {pastExhibitions.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  過去の展覧会はありません
                </p>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {pastExhibitions.map((exhibition) => (
                    <Card key={exhibition.id} className="hover-lift opacity-80">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {getStatusBadge(exhibition.status)}
                          {getTypeBadge(exhibition.type)}
                        </div>
                        <h3 className="text-xl font-bold mb-1">{exhibition.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{exhibition.titleEn}</p>
                        
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(exhibition.startDate)} - {formatDate(exhibition.endDate)}
                          </div>
                        </div>
                        
                        {exhibition.vrTourUrl && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={exhibition.vrTourUrl} target="_blank" rel="noopener noreferrer">
                              アーカイブを見る
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">展覧会を開催しませんか？</h2>
            <p className="text-muted-foreground mb-6">
              歓喜ラボでは、アーティストの展覧会開催をサポートしています。
              実地での展示からオンラインVR展示まで、ご要望に合わせてプランをご提案します。
            </p>
            <Button asChild>
              <Link href="/contact">展覧会について相談する</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
