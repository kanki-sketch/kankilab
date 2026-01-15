import { useState } from "react";
import { Link, useSearch } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";

// Static space data for initial display
const staticSpaces = {
  "59rakuji": [
    { code: "A", name: "Space A", nameJa: "スペースA", capacity: 20, description: "メインギャラリースペース。大規模な展示やイベントに最適。" },
    { code: "B", name: "Space B", nameJa: "スペースB", capacity: 10, description: "和室スペース。茶会やワークショップに。" },
    { code: "C", name: "Space C", nameJa: "スペースC", capacity: 8, description: "工房スペース。七宝焼きや絵付け体験に。" },
    { code: "D", name: "Space D", nameJa: "スペースD", capacity: 6, description: "アトリエスペース。制作活動に集中できる環境。" },
    { code: "E", name: "Space E", nameJa: "スペースE", capacity: 4, description: "個室スペース。アーティスト滞在や小規模ミーティングに。" },
    { code: "F", name: "Space F", nameJa: "スペースF", capacity: 15, description: "多目的スペース。撮影やトークイベントに。" },
    { code: "G", name: "Space G", nameJa: "スペースG", capacity: 30, description: "庭園スペース。屋外イベントや展示に。" },
  ],
  "syuuun": [
    { code: "H", name: "Space H", nameJa: "スペースH", capacity: 8, description: "メインスタジオ。制作や小規模展示に。" },
    { code: "I", name: "Space I", nameJa: "スペースI", capacity: 4, description: "プライベートルーム。集中制作やミーティングに。" },
    { code: "J", name: "Space J", nameJa: "スペースJ", capacity: 6, description: "共有スペース。コワーキングや交流に。" },
  ],
};

export default function Spaces() {
  const { language, t } = useLanguage();
  const searchParams = new URLSearchParams(window.location.search);
  const initialLocation = searchParams.get("location") || "all";
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);

  const allSpaces = [
    ...staticSpaces["59rakuji"].map(s => ({ ...s, location: "59rakuji" as const })),
    ...staticSpaces["syuuun"].map(s => ({ ...s, location: "syuuun" as const })),
  ];

  const filteredSpaces = selectedLocation === "all" 
    ? allSpaces 
    : allSpaces.filter(s => s.location === selectedLocation);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("spaces.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {language === "ja" 
                ? "千葉・極楽寺と京都・秋雲工房、2つの拠点で10のユニークなスペースをご用意。展示、イベント、制作、撮影など、目的に合わせてお選びください。"
                : "10 unique spaces across two locations in Chiba (Gokurakuji) and Kyoto (Shuun Studio). Choose the perfect space for exhibitions, events, production, photography, and more."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Filter & List */}
      <section className="py-12">
        <div className="container">
          <Tabs value={selectedLocation} onValueChange={setSelectedLocation} className="mb-8">
            <TabsList>
              <TabsTrigger value="all">{language === "ja" ? "すべて" : "All"}</TabsTrigger>
              <TabsTrigger value="59rakuji">59 Rakuji{language === "ja" ? "（千葉）" : " (Chiba)"}</TabsTrigger>
              <TabsTrigger value="syuuun">{language === "ja" ? "秋雲工房（京都）" : "Shuun Studio (Kyoto)"}</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpaces.map((space) => (
              <Link key={space.code} href={`/spaces/${space.code}`}>
                <Card className="h-full hover-lift cursor-pointer group overflow-hidden">
                  {/* Image placeholder */}
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/10 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary/20">
                        {space.code}
                      </span>
                    </div>
                    <Badge 
                      className="absolute top-3 left-3"
                      variant={space.location === "59rakuji" ? "default" : "secondary"}
                    >
                      {space.location === "59rakuji" 
                        ? "59 Rakuji" 
                        : (language === "ja" ? "秋雲工房" : "Shuun Studio")
                      }
                    </Badge>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {language === "ja" ? space.nameJa : space.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{language === "ja" ? space.name : space.nameJa}</p>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-1" />
                        {space.capacity}{language === "ja" ? "名" : " people"}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {space.description}
                    </p>
                    <div className="flex items-center text-sm text-primary">
                      {language === "ja" ? "詳細・予約" : "Details & Reserve"}
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">59 Rakuji</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                千葉県の極楽寺にある日本の伝統的な和風大宅。
                7つのスペース（Space A〜G）を備え、展示、イベント、
                アーティスト滞在、工房体験など多目的に利用可能です。
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 大規模展示・イベント対応</li>
                <li>• 工房体験（七宝焼き、絵付け、パート・ド・ヴェール）</li>
                <li>• アーティスト短期滞在</li>
                <li>• VRツアー対応</li>
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">秋雲工房</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                京都の一戸建てを活用したクリエイティブスペース。
                3つのスペース（Space H〜J）で、静かな環境での
                制作や小規模展示に最適です。
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 制作・アトリエ利用</li>
                <li>• 小規模展示</li>
                <li>• コワーキング</li>
                <li>• ミーティング</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
