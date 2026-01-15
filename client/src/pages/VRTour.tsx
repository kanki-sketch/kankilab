import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, ExternalLink, Smartphone, Monitor, Headset } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function VRTour() {
  const { t } = useLanguage();
  
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Virtual Reality</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {t("vr.59rakuji")}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {t("vr.description")}
            </p>
            <Button size="lg" asChild>
              <a href="https://kankilab.com/59-rakuji" target="_blank" rel="noopener noreferrer">
                <Play className="mr-2 h-5 w-5" />
                {t("vr.start")}
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Preview */}
      <section className="py-12">
        <div className="container">
          <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center mb-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Play className="h-10 w-10 text-primary" />
              </div>
              <p className="text-muted-foreground">{t("vr.title")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8 text-center">体験できること</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="font-semibold mb-2">和風建築の探索</h3>
                <p className="text-sm text-muted-foreground">
                  伝統的な日本家屋の構造と美しさを、360度のパノラマビューで体験できます。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="font-semibold mb-2">バーチャル展示</h3>
                <p className="text-sm text-muted-foreground">
                  現在開催中の展示や過去のアーカイブを、オンラインでご覧いただけます。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="font-semibold mb-2">スペース確認</h3>
                <p className="text-sm text-muted-foreground">
                  各スペースの広さや雰囲気を事前に確認し、利用計画に役立てられます。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to View */}
      <section className="py-12">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8 text-center">視聴方法</h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <Monitor className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">PC / Mac</h3>
                <p className="text-sm text-muted-foreground">
                  ブラウザで直接視聴。マウスでドラッグして360度見渡せます。
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Smartphone className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">スマートフォン</h3>
                <p className="text-sm text-muted-foreground">
                  端末を動かして周囲を見渡せます。ジャイロセンサー対応。
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Headset className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">VRヘッドセット</h3>
                <p className="text-sm text-muted-foreground">
                  Meta Quest等のVRデバイスで、より没入感のある体験が可能です。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Spaces in VR */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8 text-center">VRで見られるスペース</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["A", "B", "C", "D", "E", "F", "G"].map((code) => (
              <Card key={code} className="hover-lift">
                <CardContent className="p-4">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded mb-3 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary/30">{code}</span>
                  </div>
                  <h3 className="font-semibold">Space {code}</h3>
                  <p className="text-sm text-muted-foreground">59 Rakuji</p>
                </CardContent>
              </Card>
            ))}
            <Card className="hover-lift border-dashed">
              <CardContent className="p-4 flex flex-col items-center justify-center h-full text-center">
                <p className="text-sm text-muted-foreground mb-2">京都・秋雲工房も</p>
                <p className="text-sm text-muted-foreground">Coming Soon</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">実際に訪れてみませんか？</h2>
            <p className="text-muted-foreground mb-6">
              VRツアーで気になったスペースがあれば、ぜひ実際にお越しください。
              工房体験やスペースレンタルのご予約を承っています。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/spaces">スペースを予約</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/workshops">工房体験を予約</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
