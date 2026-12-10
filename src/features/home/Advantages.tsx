import { AnimatedChatIphone } from '@/components/chat/AnimatedChatIphone';
import { Counter } from '@/components/ui/Counter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './Advantages.module.scss';

export function Advantages() {
  return (
    <section id="advantages" tabIndex={-1} data-anchor-target className={s.section}>
      <SectionHeading
        label="Чому обирають нас"
        title="Результат у кожному проєкті завдяки дизайну та функціональності."
        mutedSuffix="дизайну та функціональності."
        compact
      />
      <div className={s.advantages}>
        <div className={s.chat}>
          <AnimatedChatIphone />
        </div>
        <div className={s.benefits}>
          <p className={s.statement} data-reveal="fade">
            <span>Без зайвих слів — лише результат.</span> Продуманий дизайн та інструменти, які
            спрощують роботу.
          </p>
          <div className={s.statistics} data-reveal="fade">
            <article className={s.statistic} aria-labelledby="completed-projects-label">
              <div className={s.metric}>
                <strong>
                  <Counter value={1} suffix="" />
                </strong>
                <span className={s.index} aria-hidden="true">
                  01
                </span>
              </div>
              <div className={s.details}>
                <h3 id="completed-projects-label">Команда на весь цикл</h3>
                <p>
                  Дизайнери, розробники та фахівці з кібербезпеки працюють над спільною задачею
                  вашого бізнесу.
                </p>
              </div>
            </article>
            <article className={s.statistic} aria-labelledby="launch-time-label">
              <div className={s.metric}>
                <strong>
                  <Counter value={12} suffix=" міс." />
                </strong>
                <span className={s.index} aria-hidden="true">
                  02
                </span>
              </div>
              <div className={s.details}>
                <h3 id="launch-time-label">Відповідальності після запуску</h3>
                <p>
                  Безкоштовно виправляємо власні технічні помилки протягом року. Нові функції та
                  розвиток погоджуємо окремо.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
