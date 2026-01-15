import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const workshops = [
  {
    slug: "shippo-yaki",
    name: "Cloisonné Enamel",
    nameJa: "七宝焼き体験",
    description: "伝統的な七宝焼きの技法を学び、美しいエナメル作品を制作します。初心者の方でも安心してご参加いただけます。",
    duration: 120,
    maxParticipants: 6,
    price: 8000,
    features: ["材料費込み", "作品お持ち帰り", "初心者歓迎"],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    slug: "etsuke",
    name: "Ceramic Painting",
    nameJa: "絵付け体験",
    description: "陶磁器に絵を描く伝統的な技法。お皿やカップに自分だけのデザインを施し、オリジナル作品を作ります。",
    duration: 90,
    maxParticipants: 8,
    price: 6000,
    features: ["材料費込み", "焼成後郵送", "初心者歓迎"],
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    slug: "pate-de-verre",
    name: "Pâte de Verre",
    nameJa: "パート・ド・ヴェール体験",
    description: "ガラスの粉を型に詰めて焼成する古代からの技法。透明感のある美しいガラス作品を制作します。",
    duration: 150,
    maxParticipants: 4,
    price: 12000,
    features: ["材料費込み", "焼成後郵送", "中級者向け"],
    gradient: "from-purple-500/20 to-pink-500/20",
  },
];

export default function Workshops() {
  const { language, t } = useLanguage();
  
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("workshops.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {language === "ja" 
                ? "伝統工芸の技術に触れ、自分だけの作品を創り出す喜びを体験してください。初心者から経験者まで、丁寧にサポートいたします。"
                : "Experience the joy of traditional crafts and create your own unique pieces. We provide careful guidance for beginners and experienced participants alike."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Workshop List */}
      <section className="py-12">
        <div className="container">
          <div className="grid gap-8">
            {workshops.map((workshop) => (
              <Card key={workshop.slug} className="overflow-hidden hover-lift">
                <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[400px_1fr]">
                  {/* Image */}
                  <div className={`aspect-[4/3] md:aspect-auto bg-gradient-to-br ${workshop.gradient} flex items-center justify-center`}>
                    <Sparkles className="h-16 w-16 text-primary/30" />
                  </div>
                  
                  {/* Content */}
                  <CardContent className="p-6 flex flex-col">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold mb-1">{language === "ja" ? workshop.nameJa : workshop.name}</h2>
                      <p className="text-muted-foreground mb-4">{language === "ja" ? workshop.name : workshop.nameJa}</p>
                      <p className="text-muted-foreground mb-4">{workshop.description}</p>
                      
                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {workshop.features.map((feature) => (
                          <Badge key={feature} variant="secondary">{feature}</Badge>
                        ))}
                      </div>
                      
                      {/* Info */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {language === "ja" ? `約${workshop.duration}分` : `~${workshop.duration} min`}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {language === "ja" ? `最大${workshop.maxParticipants}名` : `Max ${workshop.maxParticipants} people`}
                        </div>
                      </div>
                    </div>
                    
                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <p className="text-sm text-muted-foreground">{language === "ja" ? "参加費" : "Fee"}</p>
                        <p className="text-2xl font-bold">¥{workshop.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">{language === "ja" ? "/人" : "/person"}</span></p>
                      </div>
                      <Button asChild>
                        <Link href={`/workshops/${workshop.slug}`}>
                          {language === "ja" ? "詳細・予約" : "Details & Book"}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">ご参加にあたって</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">持ち物</h3>
                  <p className="text-sm text-muted-foreground">
                    汚れても良い服装でお越しください。エプロンはご用意しております。
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">キャンセルポリシー</h3>
                  <p className="text-sm text-muted-foreground">
                    3日前まで無料、2日前50%、前日以降100%のキャンセル料が発生します。
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">作品のお届け</h3>
                  <p className="text-sm text-muted-foreground">
                    焼成が必要な作品は、完成後に郵送いたします（送料別途）。
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">お支払い</h3>
                  <p className="text-sm text-muted-foreground">
                    オンライン決済（クレジットカード）または当日現金払いが可能です。
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
