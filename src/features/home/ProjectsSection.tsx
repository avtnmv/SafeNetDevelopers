import { SectionHeading } from '@/components/ui/SectionHeading';
import { WorkCarousel } from '@/features/graphic-design/WorkCarousel';
import { projects } from '@/lib/content';
import s from './ProjectsSection.module.scss';

export function ProjectsSection() {
  return (
    <section id="projects" tabIndex={-1} data-anchor-target className={s.section}>
      <div className={s.headingRow}>
        <SectionHeading title="Проєкти." />
        <p className={s.intro} data-reveal="fade">
          Сайти для різних задач бізнесу — від презентації послуг до складних цифрових продуктів.
        </p>
      </div>
      <WorkCarousel
        slides={[
          ['boltshift', 'dasp', 1028, 645],
          ['mastermail', 'pablos', 1029, 645],
          ['ephemeral', 'safenet', 1028, 645],
          ['warpspeed', 'hotel', 1028, 645],
          ['powersurge', 'skyrend', 1028, 645],
          ['cloudwatch', 'identity', 1028, 576],
        ].map(([slug, image, width, height]) => {
          const project = projects.find((project) => project.slug === slug)!;
          return {
            src: `/media/web-projects/${image}.webp`,
            alt: `Перший екран сайту ${project.name}`,
            aspectRatio: Number(width) / Number(height),
            title: project.name,
            summary: project.caseSummary,
          };
        })}
      />
    </section>
  );
}
