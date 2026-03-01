import "./globals.css";

export const metadata = {
  title: "One Time Message",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}