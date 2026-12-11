import './globals.css';

export const metadata = { title: 'Northwind' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav><b>Northwind</b><a href="/pricing">Pricing</a><a href="/">Home</a></nav>
        {children}
      </body>
    </html>
  );
}
