import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Camera, 
  Mic, 
  Users, 
  Palette, 
  Calendar, 
  Building2,
  ArrowRight,
  Check
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const services = [
  {
    icon: Palette,
    title: "展覧会・展示",
    description: "アート作品の展示会、個展、グループ展の企画・運営をサポート。空間デザインから広報まで一貫してお手伝いします。",
    features: ["空間デザイン", "照明設計", "広報支援", "オープニングイベント"],
  },
  {
    icon: Users,
    title: "ワークショップ",
    description: "七宝焼き、絵付け、パート・ド・ヴェールなどの工房体験から、オリジナルワークショップの企画・運営まで。",
    features: ["講師手配", "材料準備", "参加者管理", "記録撮影"],
  },
  {
    icon: Mic,
    title: "トークイベント",
    description: "アーティストトーク、レクチャー、パネルディスカッションなど、知的交流の場を提供します。",
    features: ["会場設営", "音響設備", "配信対応", "記録・アーカイブ"],
  },
  {
    icon: Camera,
    title: "撮影・ロケ",
    description: "和風建築や庭園を活かした撮影ロケーション。CM、映画、雑誌、ポートレートなど様々な用途に対応。",
    features: ["ロケハン対応", "照明機材", "控室完備", "駐車場あり"],
  },
  {
    icon: Building2,
    title: "企業イベント",
    description: "チームビルディング、研修、レセプションなど、企業向けイベントの会場としてご利用いただけます。",
    features: ["ケータリング手配", "プロジェクター", "WiFi完備", "貸切対応"],
  },
  {
    icon: Calendar,
    title: "アーティスト滞在",
    description: "制作に集中できる環境を提供。短期滞在から長期レジデンスまで、アーティストの創作活動をサポート。",
    features: ["宿泊設備", "アトリエ", "制作支援", "展示機会"],
  },
];

const pricingExamples = [
  { service: "スペースレンタル（時間）", price: "¥2,000〜", note: "スペースにより異なる" },
  { service: "スペースレンタル（1日）", price: "¥12,000〜", note: "スペースにより異なる" },
  { service: "展覧会パッケージ", price: "¥100,000〜", note: "1週間、企画・運営込み" },
  { service: "ワークショップ運営", price: "応相談", note: "内容により見積もり" },
  { service: "撮影ロケ", price: "¥30,000〜", note: "半日〜" },
];

export default function Events() {
  const { t } = useLanguage();
  
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("events.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {t("events.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">サービス内容</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="hover-lift">
                <CardContent className="p-6">
                  <service.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-1">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-muted-foreground">
                        <Check className="h-3 w-3 mr-2 text-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">料金の目安</h2>
            <Card>
              <CardContent className="p-0">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-semibold">サービス</th>
                      <th className="text-right p-4 font-semibold">料金</th>
                      <th className="text-right p-4 font-semibold hidden sm:table-cell">備考</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricingExamples.map((item, index) => (
                      <tr key={item.service} className={index !== pricingExamples.length - 1 ? "border-b" : ""}>
                        <td className="p-4">{item.service}</td>
                        <td className="p-4 text-right font-semibold">{item.price}</td>
                        <td className="p-4 text-right text-sm text-muted-foreground hidden sm:table-cell">{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
            <p className="text-sm text-muted-foreground text-center mt-4">
              ※ 上記は目安です。詳細はお問い合わせください。
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8 text-center">ご利用の流れ</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                { step: 1, title: "お問い合わせ", description: "フォームまたはメールでご連絡ください。ご希望の内容、日程、人数などをお知らせください。" },
                { step: 2, title: "ヒアリング・下見", description: "詳細なご要望をお伺いし、必要に応じてスペースの下見をご案内します。" },
                { step: 3, title: "お見積り・ご提案", description: "ご要望に基づいて、最適なプランとお見積りをご提案します。" },
                { step: 4, title: "ご契約・準備", description: "内容にご納得いただけましたら、ご契約となります。開催に向けて準備を進めます。" },
                { step: 5, title: "イベント開催", description: "当日は担当者がサポート。安心してイベントを開催いただけます。" },
              ].map((item, index) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div className="flex-1 pb-6 border-b last:border-0">
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8 text-center">利用可能なスペース</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">59 Rakuji</h3>
                <p className="text-sm text-muted-foreground mb-4">千葉県・極楽寺</p>
                <p className="text-muted-foreground mb-4">
                  日本の伝統的な和風大宅。7つのスペース（Space A〜G）を備え、
                  大規模な展示からプライベートなイベントまで対応可能。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">最大30名</Badge>
                  <Badge variant="secondary">庭園あり</Badge>
                  <Badge variant="secondary">工房設備</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/spaces?location=59rakuji">
                    スペースを見る
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">秋雲工房</h3>
                <p className="text-sm text-muted-foreground mb-4">京都</p>
                <p className="text-muted-foreground mb-4">
                  京都の一戸建てを活用したクリエイティブスペース。
                  3つのスペース（Space H〜J）で、静かな環境での制作や小規模イベントに最適。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">最大8名</Badge>
                  <Badge variant="secondary">制作向き</Badge>
                  <Badge variant="secondary">長期滞在可</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/spaces?location=syuuun">
                    スペースを見る
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">イベントのご相談</h2>
            <p className="text-muted-foreground mb-6">
              展覧会、ワークショップ、撮影、企業イベントなど、
              どんなご相談でもお気軽にお問い合わせください。
              ご要望に合わせて最適なプランをご提案します。
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                お問い合わせフォームへ
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
