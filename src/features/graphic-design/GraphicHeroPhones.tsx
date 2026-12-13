import { ServiceIcon, type ServiceBadgeIcon } from '@/components/services/ServiceBadges';
import s from './GraphicHeroPhones.module.scss';

const badges: { label: string; icon: ServiceBadgeIcon }[] = [
  { label: 'Соцмережі', icon: 'instagram' },
  { label: 'Презентації', icon: 'slides' },
  { label: 'Реклама', icon: 'growth' },
  { label: 'Друк', icon: 'type' },
];

function Phone({
  position,
  src,
  alt,
  social = false,
}: {
  position: 'left' | 'center' | 'right';
  src: string;
  alt: string;
  social?: boolean;
}) {
  return (
    <div className={`${s.phone} ${s[position]}`}>
      <div className={`${s.screen} ${social ? s.socialScreen : s.storyScreen}`}>
        {!social && (
          <div className={s.status} aria-hidden="true">
            <span>9:41</span>
            <span>▮▮▮ ▰</span>
          </div>
        )}
        <img
          src={src}
          alt={alt}
          width={social ? 640 : 540}
          height={social ? 1385 : 960}
          fetchPriority={social ? 'high' : 'auto'}
          decoding="async"
        />
        {!social && (
          <div className={s.storyFooter} aria-hidden="true">
            <span>Надіслати повідомлення</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </div>
        )}
        <span className={s.island} aria-hidden="true" />
        <span className={s.homeIndicator} aria-hidden="true" />
      </div>
      <span className={s.volume} aria-hidden="true" />
      <span className={s.power} aria-hidden="true" />
    </div>
  );
}

export function GraphicHeroPhones() {
  return (
    <div className={s.stage} aria-label="Приклади дизайну реклами та оформлення соцмереж">
      <Phone
        position="left"
        src="/media/graphic-design/hr-creative.webp"
        alt="Рекламний креатив вакансії HR-менеджера в чорних і рожевих кольорах"
      />
      <Phone
        position="right"
        src="/media/graphic-design/chat-creative.webp"
        alt="Рекламний креатив вакансії чат-менеджера з LEGO-персонажем"
      />
      <Phone
        position="center"
        src="/media/graphic-design/safenet-social.webp"
        alt="Оформлення Instagram-профілю SafeNet Security: опис, актуальні історії та сітка публікацій"
        social
      />
      <ul className={s.badges} aria-label="Напрями графічного дизайну">
        {badges.map(({ label, icon }) => (
          <li key={label}>
            <span className={s.badge}>
              <ServiceIcon icon={icon} />
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
