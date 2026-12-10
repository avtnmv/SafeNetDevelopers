import { WebsiteQuestions } from './WebsiteQuestions';
import s from './Contact.module.scss';
import { PhoneInput } from './PhoneInput';
import { PlanSelect } from './PlanSelect';
import { ContactFormHeading } from './ContactVariant';
export function ContactFormContent() {
  return (
    <>
      <div className={s.formHeading}>
        <ContactFormHeading />
      </div>
      <div className={s.fields}>
        <label htmlFor="contact-name">
          Ваше ім’я*
          <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
        </label>
        <PhoneInput />
        <label htmlFor="contact-email">
          Електронна пошта (необов’язково)
          <input
            id="contact-email"
            name="email"
            autoComplete="email"
            type="email"
            maxLength={254}
          />
        </label>
        <PlanSelect />
        <WebsiteQuestions />
        <label htmlFor="contact-message">
          Деталі (необов’язково)
          <textarea id="contact-message" name="message" rows={2} maxLength={800} />
        </label>
      </div>
      <button type="submit">Надіслати заявку</button>
      <p className={s.consent}>
        Надсилаючи форму, ви погоджуєтесь з{' '}
        <a href="/legal/terms-of-service">умовами використання</a> та{' '}
        <a href="/legal/privacy-policy">політикою конфіденційності</a>. Дані заявки передаються
        нашій команді через Telegram.
      </p>
    </>
  );
}
