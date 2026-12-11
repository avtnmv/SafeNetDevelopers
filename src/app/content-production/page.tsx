import { pageMetadata } from '@/lib/seo';
import { ContentProductionPage } from '@/features/content-production/ContentProductionPage';

export const metadata = pageMetadata(
  'Контент-продакшн для бізнесу: відео, сценарії та монтаж',
  'Сценарії, Reels, TikTok, Shorts, YouTube, подкасти, рекламні креативи та AI-відео. Контент-пакети й адаптації для ваших каналів від SafeNet Developers.',
  '/content-production',
);

export default function Page() {
  return <ContentProductionPage />;
}
