export const metadata = {
  title: 'Aromika_Perfume — Мужской каталог',
  description: 'Мужские ароматы Aromika_Perfume',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
