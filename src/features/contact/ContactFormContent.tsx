import s from './Contact.module.scss';
import { PhoneInput } from './PhoneInput';
import { ContactPlan } from './ContactPlan';
import { contactCopy, type ContactVariant } from '@/lib/contact-options';
export function ContactFormContent({ variant = 'general' }: { variant?: ContactVariant }) {
  const copy = contactCopy[variant];
  const contactChoice = variant === 'graphic' || variant === 'production';
  return (
    <>
      {!contactChoice && (
        <div className={s.formHeading}>
          <h3>{copy.heading}</h3>
        </div>
      )}
      {contactChoice && (
        <p id="contact-choice-hint" className={s.contactHint}>
          Залиште телефон або email — достатньо одного способу зв’язку.
        </p>
      )}
      <div className={s.fields}>
        <label htmlFor="contact-name">
          Ваше ім’я*
          <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
        </label>
        <PhoneInput required={!contactChoice} />
        <label htmlFor="contact-email">
          {contactChoice ? 'Електронна пошта' : 'Електронна пошта (необов’язково)'}
          <input
            id="contact-email"
            name="email"
            autoComplete="email"
            type="email"
            aria-describedby={contactChoice ? 'contact-choice-hint' : undefined}
            maxLength={254}
          />
        </label>
        <ContactPlan variant={variant} />
        <label htmlFor="contact-message">
          Деталі (необов’язково)
          <textarea
            id="contact-message"
            name="message"
            rows={2}
            maxLength={2500}
            placeholder={copy.placeholder}
          />
        </label>
      </div>
      <button type="submit">
        {variant === 'production'
          ? 'Обговорити задачу'
          : contactChoice
            ? 'Надіслати запит'
            : 'Надіслати заявку'}
      </button>
      <p className={s.consent}>
        Надсилаючи форму, ви погоджуєтесь з{' '}
        <a href="/legal/terms-of-service">умовами використання</a> та{' '}
        <a href="/legal/privacy-policy">політикою конфіденційності</a>. Дані заявки передаються
        нашій команді через Telegram.
      </p>
    </>
  );
}
