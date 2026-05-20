import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import SceneBackground from "@/components/SceneBackground";
import SideText from "@/components/SideText";
import Nav from "@/components/Nav";
import MobileHeader from "@/components/MobileHeader";
import CustomCursor from "@/components/CustomCursor";
import Lightbox from "@/components/Lightbox";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOI | Web Design & Creative Strategy",
  description:
    "誰かの記憶に引っかかる、違和感と想いをデザインする。Web Design & Creative Strategy by NOI.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={montserrat.className}>
        <LoadingScreen />
        <SceneBackground />
        <SideText />

        {/* PC固定ロゴ */}
        <a href="/#fv" className="logo">
          NOI
        </a>

        {/* PC用ナビゲーション */}
        <Nav />

        {/* スマホ用ヘッダー＆フルスクリーンメニュー */}
        <MobileHeader />

        {/* カスタムカーソル */}
        <CustomCursor />

        {/* ライトボックス */}
        <Lightbox />

        {/* メインカラム */}
        <main className="phone-column">{children}</main>
      </body>
    </html>
  );
}
