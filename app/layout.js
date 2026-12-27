import "./globals.css";

export const metadata = {
  title: "Arvex CRM | Arvex Technologies",
  description: "Arvex CRM - simple mobile and web app to manage clients, follow-ups, sales and marketing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
