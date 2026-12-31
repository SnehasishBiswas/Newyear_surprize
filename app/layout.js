import "./globals.css";

export const metadata = {
  title: "A Little Universe | New Year 2027",
  description: "A magical New Year surprise made with love.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
