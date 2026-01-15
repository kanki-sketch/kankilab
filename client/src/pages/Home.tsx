import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  ArrowRight, 
  MapPin, 
  Palette, 
  Calendar, 
  Sparkles,
  Play,
  Building2,
  Brush,
  Image as ImageIcon
} from "lucide-react";

export default function Home() {
  const { language, t } = useLanguage();
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/50" />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Japanese Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 fade-in">
              歓喜ラボ
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-6 fade-in" style={{ animationDelay: "0.1s" }}>
              Kanki Lab
            </p>
            
            {/* Tagline */}
            <p className="text-lg sm:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed fade-in whitespace-pre-line" style={{ animationDelay: "0.2s" }}>
              {t("home.tagline")}
            </p>
            
            {/* English Subtitle - Show in Japanese and Chinese modes */}
            {(language === "ja" || language === "zh") && (
              <p className="text-sm text-muted-foreground mb-12 fade-in" style={{ animationDelay: "0.3s" }}>
                We bring art and technology together<br />
                as a single form of creation.
              </p>
            )}
            
            {language === "en" && <div className="mb-12" />}
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" asChild>
                <Link href="/spaces">
                  {t("home.cta.spaces")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/vr-tour">
                  <Play className="mr-2 h-4 w-4" />
                  {t("home.cta.vr")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 jp-heading inline-block">
              コンセプト
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mt-8 whitespace-pre-line">
              {t("home.description")}
            </p>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-lift bg-card/50 backdrop-blur">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">創造の喜び</h3>
                <p className="text-muted-foreground text-sm">
                  工房体験を通じて、伝統工芸の技術に触れ、
                  自分だけの作品を創り出す喜びを体験できます。
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift bg-card/50 backdrop-blur">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">空間の力</h3>
                <p className="text-muted-foreground text-sm">
                  歴史ある和風建築と現代的なスペースが融合し、
                  創造性を刺激する唯一無二の環境を提供します。
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift bg-card/50 backdrop-blur">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">発信の場</h3>
                <p className="text-muted-foreground text-sm">
                  オンラインギャラリーとVR展示で、
                  アーティストの作品を世界中に届けます。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 jp-heading inline-block">
              ロケーション
            </h2>
            <p className="text-muted-foreground mt-8">
              2つの拠点で、多様な体験をお届けします
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* 59 Rakuji */}
            <Card className="overflow-hidden hover-lift group">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-6xl font-bold text-primary/20">59</span>
                    <p className="text-sm text-muted-foreground mt-2">Rakuji</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="text-xl font-semibold">59 Rakuji</h3>
                    <p className="text-sm text-muted-foreground">千葉県・極楽寺</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  日本の伝統的な和風大宅を活用した、7つのユニークなスペース。
                  展示、イベント、アーティスト滞在、工房体験など多目的に利用可能。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-secondary px-2 py-1 rounded">Space A-G</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">工房体験</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">展示</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">イベント</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/spaces?location=59rakuji">
                    詳細を見る
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            {/* Syuuun Kyoto */}
            <Card className="overflow-hidden hover-lift group">
              <div className="aspect-[4/3] bg-gradient-to-br from-accent/20 to-primary/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-4xl font-bold text-accent/30" style={{ fontFamily: "var(--font-serif)" }}>秋雲</span>
                    <p className="text-sm text-muted-foreground mt-2">Syuuun</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="text-xl font-semibold">秋雲工房</h3>
                    <p className="text-sm text-muted-foreground">京都</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  京都の一戸建てを活用した、3つのクリエイティブスペース。
                  静かな環境で、制作や展示に集中できる空間を提供。
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-secondary px-2 py-1 rounded">Space H-J</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">制作</span>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">展示</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/spaces?location=syuuun">
                    詳細を見る
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 jp-heading inline-block">
              サービス
            </h2>
            <p className="text-muted-foreground mt-8">
              多様なニーズに応える、歓喜ラボのサービス
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Workshop */}
            <Link href="/workshops">
              <Card className="h-full hover-lift cursor-pointer group">
                <CardContent className="p-6">
                  <Brush className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">工房体験</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    七宝焼き、絵付け、パート・ド・ヴェールなど、
                    伝統工芸を体験できるワークショップ
                  </p>
                  <span className="text-sm text-primary flex items-center">
                    予約する
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
            
            {/* Gallery */}
            <Link href="/gallery">
              <Card className="h-full hover-lift cursor-pointer group">
                <CardContent className="p-6">
                  <Palette className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">ギャラリー</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    アーティストの作品を展示・販売。
                    あなたの作品も出品できます
                  </p>
                  <span className="text-sm text-primary flex items-center">
                    作品を見る
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
            
            {/* Space Rental */}
            <Link href="/spaces">
              <Card className="h-full hover-lift cursor-pointer group">
                <CardContent className="p-6">
                  <Building2 className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">スペースレンタル</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    展示、撮影、イベント、制作など
                    目的に合わせた空間をご提供
                  </p>
                  <span className="text-sm text-primary flex items-center">
                    スペースを探す
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
            
            {/* Events */}
            <Link href="/events">
              <Card className="h-full hover-lift cursor-pointer group">
                <CardContent className="p-6">
                  <Calendar className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">イベント受託</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    展覧会、トークイベント、ワークショップなど
                    企画から運営までサポート
                  </p>
                  <span className="text-sm text-primary flex items-center">
                    相談する
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* VR Tour CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              バーチャルで巡る、59 Rakuji
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              実際に訪れる前に、VRツアーで空間を体験してみませんか？
              極楽寺の和風建築と、そこに広がるアートの世界を、
              どこからでもお楽しみいただけます。
            </p>
            <Button size="lg" asChild>
              <Link href="/vr-tour">
                <Play className="mr-2 h-5 w-5" />
                VRツアーを開始
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-foreground text-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              お問い合わせ
            </h2>
            <p className="text-lg opacity-80 mb-8">
              スペースのご利用、イベントのご相談、作品の出品など、
              お気軽にお問い合わせください。
            </p>
            <Button size="lg" variant="secondary" asChild>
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
