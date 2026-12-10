import s from './Results.module.scss';

export function Results() {
  return (
    <section className={s.section}>
      <div className={s.manifesto} data-reveal="fade">
        <p>SafeNet Developers</p>
        <h2>Що буде після запуску?</h2>
        <p>
          Передаємо сайт, вихідний код і доступи. Пояснюємо, як працювати з контентом, та надаємо
          звіт про перевірку безпеки. Протягом року безкоштовно виправляємо власні технічні помилки.
          Нові функції, подальший розвиток, рекламу та SEO погоджуємо окремо.
        </p>
      </div>
    </section>
  );
}
