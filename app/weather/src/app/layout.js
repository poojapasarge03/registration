import "./globals.css";

export const metadata = {
  title: "Weather App",
  description: "Real-time weather information powered by Weatherstack API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
