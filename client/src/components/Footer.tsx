import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
              歓喜ラボ
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Kanki Lab
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              アートとテクノロジーを融合し、<br />
              創造の喜びを共有する場所
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold mb-4">ロケーション</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">59 Rakuji</strong>
                <br />千葉県・極楽寺
              </li>
              <li>
                <strong className="text-foreground">秋雲工房</strong>
                <br />京都
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">サービス</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/spaces" className="text-muted-foreground hover:text-foreground transition-colors">
                  スペースレンタル
                </Link>
              </li>
              <li>
                <Link href="/workshops" className="text-muted-foreground hover:text-foreground transition-colors">
                  工房体験
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors">
                  アートギャラリー
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-muted-foreground hover:text-foreground transition-colors">
                  イベント受託
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">お問い合わせ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  お問い合わせフォーム
                </Link>
              </li>
              <li>
                <a
                  href="https://kanki-solutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  KANKI Solutions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} 歓喜ラボ / Kanki Lab. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Powered by{" "}
            <a
              href="https://kanki-solutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              KANKI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
