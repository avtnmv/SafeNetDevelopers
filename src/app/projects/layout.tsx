import { ContactSection } from '@/features/contact/ContactSection';
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ContactSection />
    </>
  );
}
