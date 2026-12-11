import s from './Contact.module.scss';
import { WebsiteQuestions } from './WebsiteQuestions';
import { PhoneInput } from './PhoneInput';
import { PlanSelect } from './PlanSelect';
import { contactCopy, contactOptions, type ContactVariant } from '@/lib/contact-options';
export function ContactFormContent({ variant = 'general' }: { variant?: ContactVariant }) {
  const copy = contactCopy[variant];
  return (
    <>
      <div className={s.formHeading}>
        <h3>{copy.heading}</h3>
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
        <PlanSelect
          key={variant}
          options={contactOptions[variant]}
          label={copy.label}
          legend={copy.legend}
        />
        {variant === 'web' && <WebsiteQuestions />}
        <label htmlFor="contact-message">
          Деталі (необов’язково)
          <textarea
            id="contact-message"
            name="message"
            rows={2}
            maxLength={variant === 'web' ? 800 : 2500}
            placeholder={copy.placeholder}
          />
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
