import "./globals.css";

export const metadata = {
  title: "Rope, Coin & Broken DVD Player",
  description:
    "Inventive ways to combine a rope, a coin, and a broken DVD player."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
