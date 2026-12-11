import { ContactSection } from '@/features/contact/ContactSection';
import { pageMetadata } from '@/lib/seo';
import { SeoSchema } from '@/components/SeoSchema';
import { TrustStrip } from '@/features/home/TrustStrip';
import { Hero } from '@/features/home/Hero';
import { ProjectsSection } from '@/features/home/ProjectsSection';
import { Advantages } from '@/features/home/Advantages';
import { Services } from '@/features/home/Services';
import { Process } from '@/features/home/Process';
import { Testimonials } from '@/features/home/Testimonials';
import { Results } from '@/features/home/Results';
import { Team } from '@/features/home/Team';
import { Faq } from '@/features/home/Faq';
import { Pricing } from '@/features/home/Pricing';
export const metadata = pageMetadata(
  'Розробка сайтів для бізнесу — SafeNet Developers',
  'Сайти під завдання бізнесу: структура, дизайн, розробка, аналітика та перевірка безпеки. Лендінги від $500. Вартість і терміни погоджуємо після обговорення задачі.',
  '/web-development',
);

export default function WebDevelopmentPage() {
  return (
    <>
      <SeoSchema />
      <Hero />
      <TrustStrip />
      <ProjectsSection />
      <Services />
      <Advantages />
      <Process />
      <Pricing />
      <Results />
      <Testimonials />
      <Team />
      <Faq />
      <ContactSection variant="web" />
    </>
  );
}
