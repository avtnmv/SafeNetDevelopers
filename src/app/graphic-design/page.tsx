import { pageMetadata } from '@/lib/seo';
import { GraphicDesignPage } from '@/features/graphic-design/GraphicDesignPage';
export const metadata = pageMetadata(
  'Графічний дизайн для бізнесу',
  'Оформлення соцмереж, рекламні креативи, презентації, обкладинки, картки товарів і поліграфія. Цілісний дизайн для всіх каналів вашого бренду.',
  '/graphic-design',
);
export default function Page() {
  return <GraphicDesignPage />;
}
