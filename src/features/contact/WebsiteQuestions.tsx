'use client';
import { usePathname } from 'next/navigation';

export function WebsiteQuestions() {
  const pathname = usePathname();
  if (pathname !== '/' && pathname !== '/web-development') return null;
  return (
    <>
      <label htmlFor="contact-business">
        Ваш бізнес та аудиторія*
        <input
          id="contact-business"
          name="businessContext"
          required
          maxLength={250}
          placeholder="Що пропонуєте та хто ваші клієнти"
        />
      </label>
      <label htmlFor="contact-existing">
        Поточний сайт (якщо є)
        <input
          id="contact-existing"
          name="existingSite"
          maxLength={200}
          placeholder="Адреса вашого сайту"
        />
      </label>
      <label htmlFor="contact-goal">
        Основна задача сайту*
        <select id="contact-goal" name="siteGoal" required defaultValue="">
          <option value="" disabled>
            Оберіть задачу
          </option>
          {[
            'Заявки',
            'Онлайн-продажі',
            'Запис на послуги',
            'Презентація компанії та робота з партнерами',
            'Допоможіть визначити',
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label htmlFor="contact-scope">
        Сторінки, мови та потрібні функції
        <input
          id="contact-scope"
          name="siteScope"
          maxLength={250}
          placeholder="Наприклад: дві мови, оплата, CRM"
        />
      </label>
      <label htmlFor="contact-budget">
        Орієнтовний бюджет*
        <select id="contact-budget" name="budget" required defaultValue="">
          <option value="" disabled>
            Оберіть бюджет
          </option>
          {['$500–700', '$700–1 500', '$1 500–3 000', '$3 000+', 'Поки не знаю'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label htmlFor="contact-launch">
        Бажаний запуск і хто погоджує рішення
        <input
          id="contact-launch"
          name="launchContext"
          maxLength={250}
          placeholder="Ваші побажання щодо термінів і контактної особи"
        />
      </label>
    </>
  );
}
