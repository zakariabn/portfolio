import Footer from "@/components/layout/footer/Footer";

export default function OwnerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='flex flex-col min-h-dvh'>
      <section className='flex-1'>{children}</section>
      <Footer />
    </div>
  );
}
