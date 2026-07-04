import "./globals.css";
import ClientLayout from "./client-layout";

export const metadata = {
  title: "Finance Dashboard",
  description: "Personal finance manager",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
