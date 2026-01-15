import { useState } from "react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, MapPin, Users, Clock, Check } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const spacesData: Record<string, {
  code: string;
  name: string;
  nameJa: string;
  location: "59rakuji" | "syuuun";
  locationName: string;
  capacity: number;
  description: string;
  amenities: string[];
  pricePerHour: number;
  pricePerDay: number;
}> = {
  A: { code: "A", name: "Space A", nameJa: "スペースA", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 20, description: "メインギャラリースペース。大規模な展示やイベントに最適な広々とした空間です。自然光が差し込む開放的な設計で、アート作品の展示に理想的な環境を提供します。", amenities: ["WiFi", "エアコン", "照明設備", "展示用レール", "椅子20脚"], pricePerHour: 5000, pricePerDay: 30000 },
  B: { code: "B", name: "Space B", nameJa: "スペースB", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 10, description: "伝統的な和室スペース。茶会やワークショップ、小規模な展示に最適です。畳の香りと木の温もりが心を落ち着かせます。", amenities: ["WiFi", "エアコン", "茶道具一式", "座布団"], pricePerHour: 3000, pricePerDay: 18000 },
  C: { code: "C", name: "Space C", nameJa: "スペースC", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 8, description: "工房スペース。七宝焼きや絵付け体験など、ものづくりワークショップに最適な設備を完備しています。", amenities: ["WiFi", "エアコン", "作業台", "工具一式", "窯"], pricePerHour: 4000, pricePerDay: 24000 },
  D: { code: "D", name: "Space D", nameJa: "スペースD", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 6, description: "アトリエスペース。制作活動に集中できる静かな環境。アーティストの滞在制作にも対応しています。", amenities: ["WiFi", "エアコン", "イーゼル", "収納棚"], pricePerHour: 2500, pricePerDay: 15000 },
  E: { code: "E", name: "Space E", nameJa: "スペースE", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 4, description: "個室スペース。アーティスト滞在や小規模ミーティング、プライベートな制作活動に最適です。", amenities: ["WiFi", "エアコン", "デスク", "ベッド"], pricePerHour: 2000, pricePerDay: 12000 },
  F: { code: "F", name: "Space F", nameJa: "スペースF", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 15, description: "多目的スペース。撮影、トークイベント、ワークショップなど様々な用途に対応可能です。", amenities: ["WiFi", "エアコン", "プロジェクター", "スクリーン", "マイク"], pricePerHour: 4500, pricePerDay: 27000 },
  G: { code: "G", name: "Space G", nameJa: "スペースG", location: "59rakuji", locationName: "59 Rakuji（千葉・極楽寺）", capacity: 30, description: "庭園スペース。屋外イベントや展示、撮影に最適な日本庭園です。四季折々の自然を楽しめます。", amenities: ["屋外照明", "ベンチ", "東屋"], pricePerHour: 6000, pricePerDay: 36000 },
  H: { code: "H", name: "Space H", nameJa: "スペースH", location: "syuuun", locationName: "秋雲工房（京都）", capacity: 8, description: "メインスタジオ。制作や小規模展示に最適な、京都の静かな環境にあるスペースです。", amenities: ["WiFi", "エアコン", "作業台", "収納"], pricePerHour: 3500, pricePerDay: 21000 },
  I: { code: "I", name: "Space I", nameJa: "スペースI", location: "syuuun", locationName: "秋雲工房（京都）", capacity: 4, description: "プライベートルーム。集中制作やミーティングに最適な個室空間です。", amenities: ["WiFi", "エアコン", "デスク", "椅子"], pricePerHour: 2000, pricePerDay: 12000 },
  J: { code: "J", name: "Space J", nameJa: "スペースJ", location: "syuuun", locationName: "秋雲工房（京都）", capacity: 6, description: "共有スペース。コワーキングや交流、カジュアルなミーティングに最適です。", amenities: ["WiFi", "エアコン", "共有デスク", "キッチン"], pricePerHour: 1500, pricePerDay: 9000 },
};

export default function SpaceDetail() {
  const { id } = useParams<{ id: string }>();
  const space = spacesData[id?.toUpperCase() || ""];
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  
  // Get space ID from code (A=1, B=2, etc.)
  const spaceId = id ? id.toUpperCase().charCodeAt(0) - 64 : 1;
  
  // Calculate date range (current month + next 2 months)
  const today = new Date();
  const startDate = today.toISOString().split('T')[0];
  const endDate = new Date(today.getFullYear(), today.getMonth() + 3, 0).toISOString().split('T')[0];
  
  // Fetch availability data
  const { data: availabilityData } = trpc.space.getAvailability.useQuery({
    spaceId,
    startDate,
    endDate,
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    startTime: "",
    endTime: "",
    purpose: "",
    guests: "1",
  });

  const createReservation = trpc.spaceReservation.create.useMutation({
    onSuccess: () => {
      toast.success("予約リクエストを送信しました", {
        description: "確認メールをお送りしますので、しばらくお待ちください。",
      });
      setIsDialogOpen(false);
      setFormData({ name: "", email: "", phone: "", startTime: "", endTime: "", purpose: "", guests: "1" });
      setSelectedDate(undefined);
    },
    onError: (error) => {
      toast.error("予約に失敗しました", {
        description: error.message,
      });
    },
  });

  if (!space) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">スペースが見つかりません</h1>
          <Button asChild>
            <Link href="/spaces">スペース一覧に戻る</Link>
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
    
    createReservation.mutate({
      spaceCode: space.code,
      guestName: formData.name,
      guestEmail: formData.email,
      guestPhone: formData.phone,
      reservationDate: selectedDate.toISOString().split("T")[0],
      startTime: formData.startTime,
      endTime: formData.endTime,
      purpose: formData.purpose,
      numberOfGuests: parseInt(formData.guests),
    });
  };

  return (
    <Layout>
      {/* Back Link */}
      <div className="container pt-6">
        <Link href="/spaces" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" />
          スペース一覧に戻る
        </Link>
      </div>

      {/* Hero */}
      <section className="py-8">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Image */}
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
              <span className="text-8xl font-bold text-primary/20">{space.code}</span>
            </div>

            {/* Info */}
            <div>
              <Badge variant={space.location === "59rakuji" ? "default" : "secondary"} className="mb-4">
                {space.location === "59rakuji" ? "59 Rakuji" : "秋雲工房"}
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{space.nameJa}</h1>
              <p className="text-lg text-muted-foreground mb-4">{space.name}</p>
              
              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  {space.locationName}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-primary" />
                  最大{space.capacity}名
                </div>
              </div>

              <p className="text-muted-foreground mb-6">{space.description}</p>

              {/* Pricing */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">料金</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">時間利用</p>
                      <p className="text-xl font-bold">¥{space.pricePerHour.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/時間</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">1日利用</p>
                      <p className="text-xl font-bold">¥{space.pricePerDay.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/日</span></p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">設備・備品</h3>
                <div className="flex flex-wrap gap-2">
                  {space.amenities.map((amenity) => (
                    <Badge key={amenity} variant="outline">
                      <Check className="h-3 w-3 mr-1" />
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Reserve Button */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full sm:w-auto">
                    予約する
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{space.nameJa} を予約</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Calendar */}
                      <div className="sm:col-span-2">
                        <AvailabilityCalendar
                          spaceId={spaceId}
                          spaceName={space.nameJa}
                          onDateSelect={setSelectedDate}
                          bookedDates={availabilityData?.bookedDates || []}
                          blockedDates={availabilityData?.blockedDates || []}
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
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <Label htmlFor="startTime">開始時間 *</Label>
                            <Select value={formData.startTime} onValueChange={(v) => setFormData({ ...formData, startTime: v })}>
                              <SelectTrigger>
                                <SelectValue placeholder="選択" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 12 }, (_, i) => i + 9).map((hour) => (
                                  <SelectItem key={hour} value={`${hour}:00`}>{hour}:00</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="endTime">終了時間 *</Label>
                            <Select value={formData.endTime} onValueChange={(v) => setFormData({ ...formData, endTime: v })}>
                              <SelectTrigger>
                                <SelectValue placeholder="選択" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 12 }, (_, i) => i + 10).map((hour) => (
                                  <SelectItem key={hour} value={`${hour}:00`}>{hour}:00</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="guests">人数</Label>
                          <Select value={formData.guests} onValueChange={(v) => setFormData({ ...formData, guests: v })}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: space.capacity }, (_, i) => i + 1).map((num) => (
                                <SelectItem key={num} value={num.toString()}>{num}名</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="purpose">利用目的</Label>
                      <Textarea
                        id="purpose"
                        value={formData.purpose}
                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                        placeholder="展示、撮影、ワークショップなど"
                        rows={3}
                      />
                    </div>

                    <Button type="submit" className="w-full" disabled={createReservation.isPending}>
                      {createReservation.isPending ? "送信中..." : "予約リクエストを送信"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
