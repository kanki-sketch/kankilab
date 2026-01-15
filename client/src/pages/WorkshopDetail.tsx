import { useState } from "react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, Clock, Users, MapPin, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const workshopsData: Record<string, {
  slug: string;
  name: string;
  nameJa: string;
  description: string;
  longDescription: string;
  duration: number;
  maxParticipants: number;
  price: number;
  features: string[];
  includes: string[];
  schedule: string[];
  gradient: string;
}> = {
  "shippo-yaki": {
    slug: "shippo-yaki",
    name: "Cloisonné Enamel",
    nameJa: "七宝焼き体験",
    description: "伝統的な七宝焼きの技法を学び、美しいエナメル作品を制作します。",
    longDescription: "七宝焼きは、金属の表面にガラス質の釉薬を焼き付ける伝統工芸です。この体験では、銅板に銀線で模様を作り、色とりどりの釉薬を施して焼成します。約800度の窯で焼き上げることで、美しい光沢と深みのある色彩が生まれます。初心者の方でも、講師が丁寧にサポートしますので、安心してご参加いただけます。",
    duration: 120,
    maxParticipants: 6,
    price: 8000,
    features: ["材料費込み", "作品お持ち帰り", "初心者歓迎"],
    includes: ["銅板", "銀線", "釉薬", "工具一式", "エプロン", "お茶・お菓子"],
    schedule: ["10:00〜12:00", "14:00〜16:00"],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  "etsuke": {
    slug: "etsuke",
    name: "Ceramic Painting",
    nameJa: "絵付け体験",
    description: "陶磁器に絵を描く伝統的な技法でオリジナル作品を作ります。",
    longDescription: "絵付けは、素焼きの陶磁器に絵の具で模様や絵を描き、釉薬をかけて本焼きする技法です。この体験では、お皿やカップなどお好みの器を選び、自由にデザインを施していただきます。伝統的な和柄から現代的なデザインまで、あなただけのオリジナル作品を作りましょう。完成した作品は焼成後、約2週間でお届けします。",
    duration: 90,
    maxParticipants: 8,
    price: 6000,
    features: ["材料費込み", "焼成後郵送", "初心者歓迎"],
    includes: ["素焼き器（選択制）", "絵の具", "筆", "エプロン", "お茶・お菓子"],
    schedule: ["10:00〜11:30", "13:00〜14:30", "15:00〜16:30"],
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  "pate-de-verre": {
    slug: "pate-de-verre",
    name: "Pâte de Verre",
    nameJa: "パート・ド・ヴェール体験",
    description: "ガラスの粉を型に詰めて焼成する古代からの技法を体験します。",
    longDescription: "パート・ド・ヴェール（Pâte de Verre）は、「ガラスのペースト」を意味するフランス語で、古代エジプトやメソポタミアで生まれた技法です。ガラスの粉末を型に詰め、窯で焼成することで、独特の透明感と質感を持つ作品が生まれます。この体験では、小さなオブジェやアクセサリーを制作します。繊細な作業ですが、講師が丁寧にサポートします。",
    duration: 150,
    maxParticipants: 4,
    price: 12000,
    features: ["材料費込み", "焼成後郵送", "中級者向け"],
    includes: ["ガラス粉末", "型材", "工具一式", "エプロン", "お茶・お菓子"],
    schedule: ["10:00〜12:30", "14:00〜16:30"],
    gradient: "from-purple-500/20 to-pink-500/20",
  },
};

export default function WorkshopDetail() {
  const { slug } = useParams<{ slug: string }>();
  const workshop = workshopsData[slug || ""];
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    time: "",
    participants: "1",
  });

  const createBooking = trpc.workshopBooking.create.useMutation({
    onSuccess: () => {
      toast.success("予約リクエストを送信しました", {
        description: "確認メールをお送りしますので、しばらくお待ちください。",
      });
      setIsDialogOpen(false);
      setFormData({ name: "", email: "", phone: "", time: "", participants: "1" });
      setSelectedDate(undefined);
    },
    onError: (error: { message: string }) => {
      toast.error("予約に失敗しました", {
        description: error.message,
      });
    },
  });

  if (!workshop) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">ワークショップが見つかりません</h1>
          <Button asChild>
            <Link href="/workshops">工房体験一覧に戻る</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate) {
      toast.error("日付を選択してください");
      return;
    }
    if (!formData.time) {
      toast.error("時間を選択してください");
      return;
    }
    
    createBooking.mutate({
      workshopSlug: workshop.slug,
      guestName: formData.name,
      guestEmail: formData.email,
      guestPhone: formData.phone,
      sessionDate: selectedDate.toISOString().split("T")[0],
      startTime: formData.time.split("〜")[0],
      numberOfParticipants: parseInt(formData.participants),
    });
  };

  const totalPrice = workshop.price * parseInt(formData.participants || "1");

  return (
    <Layout>
      {/* Back Link */}
      <div className="container pt-6">
        <Link href="/workshops" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" />
          工房体験一覧に戻る
        </Link>
      </div>

      {/* Hero */}
      <section className="py-8">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Image */}
            <div className={`aspect-[4/3] bg-gradient-to-br ${workshop.gradient} rounded-lg flex items-center justify-center`}>
              <Sparkles className="h-24 w-24 text-primary/30" />
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{workshop.nameJa}</h1>
              <p className="text-lg text-muted-foreground mb-4">{workshop.name}</p>
              
              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {workshop.features.map((feature) => (
                  <Badge key={feature} variant="secondary">{feature}</Badge>
                ))}
              </div>
              
              {/* Info */}
              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-primary" />
                  約{workshop.duration}分
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-primary" />
                  最大{workshop.maxParticipants}名
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  59 Rakuji（千葉・極楽寺）
                </div>
              </div>

              <p className="text-muted-foreground mb-6">{workshop.longDescription}</p>

              {/* Price */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">参加費</p>
                      <p className="text-2xl font-bold">¥{workshop.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/人</span></p>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="lg">予約する</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>{workshop.nameJa} を予約</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                          <div className="grid sm:grid-cols-2 gap-6">
                            {/* Calendar */}
                            <div>
                              <Label className="mb-2 block">日付を選択 *</Label>
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                disabled={(date) => date < new Date()}
                                className="rounded-md border"
                              />
                            </div>

                            {/* Form Fields */}
                            <div className="space-y-4">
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
                                <Label htmlFor="phone">電話番号</Label>
                                <Input
                                  id="phone"
                                  type="tel"
                                  value={formData.phone}
                                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                              </div>
                              <div>
                                <Label htmlFor="time">時間帯 *</Label>
                                <Select value={formData.time} onValueChange={(v) => setFormData({ ...formData, time: v })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="選択してください" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {workshop.schedule.map((time) => (
                                      <SelectItem key={time} value={time}>{time}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="participants">参加人数 *</Label>
                                <Select value={formData.participants} onValueChange={(v) => setFormData({ ...formData, participants: v })}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {Array.from({ length: workshop.maxParticipants }, (_, i) => i + 1).map((num) => (
                                      <SelectItem key={num} value={num.toString()}>{num}名</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>

                          {/* Total */}
                          <div className="bg-muted/50 rounded-lg p-4">
                            <div className="flex justify-between items-center">
                              <span>合計金額</span>
                              <span className="text-2xl font-bold">¥{totalPrice.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              ¥{workshop.price.toLocaleString()} × {formData.participants}名
                            </p>
                          </div>

                          <Button type="submit" className="w-full" disabled={createBooking.isPending}>
                            {createBooking.isPending ? "送信中..." : "予約リクエストを送信"}
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Includes */}
              <div>
                <h3 className="font-semibold mb-3">料金に含まれるもの</h3>
                <div className="flex flex-wrap gap-2">
                  {workshop.includes.map((item) => (
                    <Badge key={item} variant="outline">
                      <Check className="h-3 w-3 mr-1" />
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">開催スケジュール</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {workshop.schedule.map((time) => (
              <Card key={time}>
                <CardContent className="p-4 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>{time}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            ※ 開催日は予約カレンダーでご確認ください。プライベートレッスンも承ります。
          </p>
        </div>
      </section>
    </Layout>
  );
}
