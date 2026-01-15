import { useState } from "react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Heart, ShoppingCart, Share2, User } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

// Sample artwork data
const artworksData: Record<number, {
  id: number;
  title: string;
  titleEn: string;
  artist: string;
  artistBio: string;
  medium: string;
  dimensions: string;
  year: number;
  price: number;
  status: "available" | "sold" | "reserved";
  description: string;
}> = {
  1: { id: 1, title: "静寂の庭", titleEn: "Garden of Silence", artist: "山田花子", artistBio: "東京藝術大学卒業。自然と静寂をテーマに油彩画を制作。", medium: "油彩・キャンバス", dimensions: "80 × 100 cm", year: 2024, price: 180000, status: "available", description: "日本庭園の静けさを表現した作品。朝霧に包まれた庭の風景を、繊細な筆致で描いています。" },
  2: { id: 2, title: "月光", titleEn: "Moonlight", artist: "佐藤太郎", artistBio: "京都を拠点に活動する日本画家。伝統技法と現代的感性の融合を追求。", medium: "日本画・和紙", dimensions: "90 × 120 cm", year: 2024, price: 250000, status: "available", description: "満月の夜、静かに輝く月光を岩絵具で表現。伝統的な日本画の技法を用いながら、現代的な解釈を加えています。" },
  3: { id: 3, title: "波紋", titleEn: "Ripples", artist: "鈴木美咲", artistBio: "陶芸家。水の動きをモチーフにした作品を多数制作。", medium: "陶器", dimensions: "直径 30 cm × 高さ 15 cm", year: 2023, price: 85000, status: "available", description: "水面に広がる波紋をイメージした器。釉薬の流れが自然な模様を生み出しています。" },
  4: { id: 4, title: "風の記憶", titleEn: "Memory of Wind", artist: "田中誠", artistBio: "彫刻家。自然素材を用いた抽象彫刻を制作。", medium: "木彫・楠", dimensions: "45 × 30 × 60 cm", year: 2024, price: 320000, status: "sold", description: "風に揺れる木々の記憶を形にした彫刻作品。楠の木目を活かした有機的なフォルム。" },
  5: { id: 5, title: "朝霧", titleEn: "Morning Mist", artist: "高橋由美", artistBio: "水彩画家。日本の四季を繊細なタッチで描く。", medium: "水彩・紙", dimensions: "50 × 70 cm", year: 2024, price: 120000, status: "available", description: "早朝の山間に立ち込める霧を、透明感のある水彩で表現。光と影の微妙なグラデーションが特徴。" },
  6: { id: 6, title: "七宝の輝き", titleEn: "Cloisonné Brilliance", artist: "伊藤健一", artistBio: "七宝焼き作家。伝統技法を継承しながら現代的なデザインを追求。", medium: "七宝焼き・銅", dimensions: "20 × 20 cm", year: 2024, price: 95000, status: "available", description: "伝統的な七宝焼きの技法で制作した装飾パネル。深い青と金の組み合わせが特徴的。" },
  7: { id: 7, title: "夜想曲", titleEn: "Nocturne", artist: "渡辺真理", artistBio: "油彩画家。夜の風景と光をテーマに制作。", medium: "油彩・キャンバス", dimensions: "60 × 80 cm", year: 2023, price: 200000, status: "reserved", description: "都市の夜景を詩的に描いた作品。街灯の光が織りなす幻想的な雰囲気。" },
  8: { id: 8, title: "光と影", titleEn: "Light and Shadow", artist: "中村優子", artistBio: "写真家。建築と光をテーマにした作品を発表。", medium: "写真・ジクレープリント", dimensions: "60 × 90 cm", year: 2024, price: 75000, status: "available", description: "古い建築物に差し込む光と、それが生み出す影を捉えた写真作品。" },
};

export default function ArtworkDetail() {
  const { id } = useParams<{ id: string }>();
  const artwork = artworksData[parseInt(id || "0")];
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const createInquiry = trpc.inquiry.create.useMutation({
    onSuccess: () => {
      toast.success("お問い合わせを送信しました", {
        description: "担当者より折り返しご連絡いたします。",
      });
      setIsInquiryOpen(false);
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error: { message: string }) => {
      toast.error("送信に失敗しました", {
        description: error.message,
      });
    },
  });

  if (!artwork) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">作品が見つかりません</h1>
          <Button asChild>
            <Link href="/gallery">ギャラリーに戻る</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    createInquiry.mutate({
      type: "artwork",
      name: formData.name,
      email: formData.email,
      message: `【作品についてのお問い合わせ】\n作品名: ${artwork.title}\nアーティスト: ${artwork.artist}\n\n${formData.message}`,
      referenceId: artwork.id,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge variant="default">販売中</Badge>;
      case "sold":
        return <Badge variant="secondary">売約済</Badge>;
      case "reserved":
        return <Badge variant="outline">予約中</Badge>;
      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* Back Link */}
      <div className="container pt-6">
        <Link href="/gallery" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" />
          ギャラリーに戻る
        </Link>
      </div>

      {/* Main Content */}
      <section className="py-8">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center">
                <span className="text-8xl text-muted-foreground/30">🎨</span>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold mb-1">{artwork.title}</h1>
                  <p className="text-lg text-muted-foreground">{artwork.titleEn}</p>
                </div>
                {getStatusBadge(artwork.status)}
              </div>

              {/* Artist */}
              <Card className="mb-6">
                <CardContent className="p-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{artwork.artist}</h3>
                    <p className="text-sm text-muted-foreground">{artwork.artistBio}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Details */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">素材・技法</p>
                    <p className="font-medium">{artwork.medium}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">サイズ</p>
                    <p className="font-medium">{artwork.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">制作年</p>
                    <p className="font-medium">{artwork.year}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">作品について</h3>
                <p className="text-muted-foreground">{artwork.description}</p>
              </div>

              {/* Price & Actions */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">価格</p>
                      <p className="text-3xl font-bold">¥{artwork.price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {artwork.status === "available" ? (
                    <div className="flex gap-2">
                      <Dialog open={isInquiryOpen} onOpenChange={setIsInquiryOpen}>
                        <DialogTrigger asChild>
                          <Button className="flex-1">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            購入・お問い合わせ
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>作品についてお問い合わせ</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleInquiry} className="space-y-4 mt-4">
                            <div>
                              <Label htmlFor="name">お名前 *</Label>
                              <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="email">メールアドレス *</Label>
                              <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="message">メッセージ</Label>
                              <Textarea
                                id="message"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="ご質問やご要望をお書きください"
                                rows={4}
                              />
                            </div>
                            <Button type="submit" className="w-full" disabled={createInquiry.isPending}>
                              {createInquiry.isPending ? "送信中..." : "送信する"}
                            </Button>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                  ) : (
                    <Button disabled className="w-full">
                      {artwork.status === "sold" ? "売約済み" : "予約済み"}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
