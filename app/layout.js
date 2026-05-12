import "./globals.css";

export const metadata = {
  title: "알바몬 프로토타입",
  description: "알바몬 UT용 모바일 웹 프로토타입",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <div className="w-full min-h-screen" style={{ background: "#fff" }}>
          {children}
        </div>
      </body>
    </html>
  );
}
