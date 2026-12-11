import s from './GraphicDesign.module.scss';

export function DesignMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d="M60 8v104"
          stroke="currentColor"
          strokeWidth="7"
          transform={`rotate(${i * 15} 60 60)`}
        />
      ))}
    </svg>
  );
}

/** Original sample layouts, presented as concepts rather than client work. */
export function DesignArtwork({ kind }: { kind: 'hero' | 'social' | 'slides' | 'print' }) {
  if (kind === 'hero')
    return (
      <div className={s.artboard} aria-hidden="true">
        <div className={s.boardLabel}>
          <span>SAFENET / DESIGN STUDIO</span>
          <span>01 — 06</span>
        </div>
        <div className={s.poster}>
          <span className={s.micro}>ВІЗУАЛЬНА КОМУНІКАЦІЯ / 01</span>
          <strong>
            ВАРТО
            <br />
            БУТИ
            <br />
            <span>ПОМІТНИМИ.</span>
          </strong>
          <DesignMark className={s.posterMark} />
          <div className={s.posterFooter}>
            <span>Ідея. Форма. Враження.</span>
            <span>SafeNet®</span>
          </div>
        </div>
        <div className={s.miniPoster}>
          <span>МЕНШЕ ШУМУ.</span>
          <DesignMark />
          <strong>
            БІЛЬШЕ
            <br />
            СЕНСУ.
          </strong>
        </div>
        <span className={s.artboardTag}>Від ідеї до кожного пікселя</span>
      </div>
    );
  if (kind === 'social')
    return (
      <div className={s.socialArt} aria-hidden="true">
        <div className={s.socialHeader}>
          <span className={s.profileMark}>S.</span>
          <div>
            <b>Ваш бренд</b>
            <small>Одна візуальна мова. Різні історії.</small>
          </div>
          <span className={s.socialDots}>•••</span>
        </div>
        <div className={s.socialTiles}>
          <div>
            <small>НОВА КОЛЕКЦІЯ</small>
            <strong>
              Знайди
              <br />
              свій
              <br />
              ритм.
            </strong>
            <span>01 / 03</span>
          </div>
          <div>
            <DesignMark />
            <small>МІСЦЕ ДЛЯ ВАШОЇ ІДЕЇ</small>
          </div>
          <div>
            <small>КАРУСЕЛЬ</small>
            <strong>
              Є що
              <br />
              сказати.
            </strong>
            <span>Гортайте далі</span>
          </div>
        </div>
        <span className={s.artCaption}>Профіль → дописи → Stories → реклама</span>
      </div>
    );
  if (kind === 'slides')
    return (
      <div className={s.slideArt} aria-hidden="true">
        <div className={s.slideBack}>
          <span>02 / СТРУКТУРА</span>
          <div className={s.chart}>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={s.slideFront}>
          <small>ВАША НАСТУПНА ВЕЛИКА ІДЕЯ</small>
          <strong>
            Говоріть
            <br />
            по суті.
          </strong>
          <div>
            <span>Презентація, яку розуміють.</span>
            <DesignMark />
          </div>
        </div>
      </div>
    );
  return (
    <div className={s.printArt} aria-hidden="true">
      <div className={s.printSheet}>
        <small>SAFENET / ВІЗУАЛЬНІ ІСТОРІЇ</small>
        <strong>
          Ідеї,
          <br />
          яких можна
          <br />
          торкнутись.
        </strong>
        <DesignMark />
        <span>PRINT EDITION / 01</span>
      </div>
      <div className={s.businessCard}>
        <b>SafeNet®</b>
        <span>Важлива кожна деталь.</span>
      </div>
    </div>
  );
}
