import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Mail, Phone, Clock, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";

const inquiryTypes = [
  { value: "space", label: "スペースレンタル" },
  { value: "workshop", label: "工房体験" },
  { value: "exhibition", label: "展覧会・展示" },
  { value: "event", label: "イベント開催" },
  { value: "shooting", label: "撮影・ロケ" },
  { value: "artist", label: "アーティスト出品・滞在" },
  { value: "corporate", label: "企業・法人のお問い合わせ" },
  { value: "other", label: "その他" },
];

export default function Contact() {
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    type: "",
    message: "",
  });

  const createInquiry = trpc.inquiry.create.useMutation({
    onSuccess: () => {
      toast.success(t("contact.success"));
      setFormData({ name: "", email: "", phone: "", company: "", type: "", message: "" });
    },
    onError: (error: { message: string }) => {
      toast.error(t("contact.error"), {
        description: error.message,
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createInquiry.mutate({
      type: formData.type || "other",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: formData.message,
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t("contact.title")}</h1>
            <p className="text-lg text-muted-foreground">
              {t("contact.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_400px] gap-12">
            {/* Form */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6">お問い合わせフォーム</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{t("contact.name")} *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t("contact.email")} *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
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
                      <Label htmlFor="company">会社名・団体名</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="type">お問い合わせ種別 *</Label>
                    <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="選択してください" />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">お問い合わせ内容 *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="ご希望の日程、人数、ご質問などをご記入ください"
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={createInquiry.isPending}>
                    {createInquiry.isPending ? "送信中..." : "送信する"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Company Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">運営会社</h3>
                  <p className="font-medium mb-1">KANKI Solutions</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    文化ソリューションを提供する会社として、
                    線下場地応用、オンラインAI応用、旅行業界のツアー制作、
                    アーティスト支援、イベント受託などを行っています。
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://kanki-solutions.com" target="_blank" rel="noopener noreferrer">
                      会社サイトを見る
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Locations */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">拠点</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="font-medium">59 Rakuji</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-6">
                        千葉県・極楽寺<br />
                        （詳細住所はご予約時にお知らせします）
                      </p>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="font-medium">秋雲工房</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-6">
                        京都<br />
                        （詳細住所はご予約時にお知らせします）
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Response Time */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">お返事について</h3>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        通常、2〜3営業日以内にご連絡いたします。
                        お急ぎの場合は、その旨をメッセージにご記入ください。
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">SNS</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    最新情報はSNSでも発信しています。
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        Instagram
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        X (Twitter)
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
