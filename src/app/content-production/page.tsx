import { pageMetadata } from '@/lib/seo';
import { ContentProductionPage } from '@/features/content-production/ContentProductionPage';

export const metadata = pageMetadata(
  'Контент-продакшн: сценарії та відеомонтаж',
  'Контент-стратегія, сценарії, монтаж Reels і YouTube, рекламні відео та AI-озвучення. Окремі задачі й регулярна підготовка контенту.',
  '/content-production',
);

export default function Page() {
  return <ContentProductionPage />;
}
