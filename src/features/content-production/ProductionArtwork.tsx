import s from './ContentProduction.module.scss';

function Aperture() {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d="M100 12 138 78 100 100"
          stroke="currentColor"
          strokeWidth="2"
          transform={`rotate(${i * 60} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="22" fill="currentColor" />
    </svg>
  );
}

export function ProductionArtwork({ kind }: { kind: 'editor' | 'shorts' | 'long' | 'motion' }) {
  if (kind === 'editor')
    return (
      <div className={s.editor} aria-hidden="true">
        <div className={s.editorBar}>
          <span>
            <i />
            <i />
            <i />
          </span>
          <span>Brand story / v.01</span>
          <span>16:9</span>
        </div>
        <div className={s.preview}>
          <span>SAFENET / CONTENT STUDIO</span>
          <strong>
            Сенс.
            <br />
            Ритм.
            <br />
            <em>Емоція.</em>
          </strong>
          <Aperture />
          <small>Ваша історія починається тут.</small>
        </div>
        <div className={s.timeline}>
          <div className={s.timecodes}>
            <span>00:00</span>
            <span>00:10</span>
            <span>00:20</span>
            <span>00:30</span>
          </div>
          <div className={s.videoTrack}>
            <span>Ідея</span>
            <span>Історія</span>
            <span>Акцент</span>
          </div>
          <div className={s.audioTrack}>
            {Array.from({ length: 44 }, (_, i) => (
              <i key={i} style={{ height: `${18 + ((i * 17 + 7) % 29)}%` }} />
            ))}
          </div>
          <div className={s.captionTrack}>
            <span>Титри</span>
            <span>Субтитри</span>
          </div>
          <span className={s.playhead} />
        </div>
      </div>
    );
  if (kind === 'shorts')
    return (
      <div className={`${s.formatArt} ${s.shortsArt}`} aria-hidden="true">
        <span className={s.formatLabel}>9:16 / VERTICAL</span>
        <div className={s.phoneFrame}>
          <span>ВАШ БРЕНД</span>
          <Aperture />
          <strong>
            Є що
            <br />
            сказати.
          </strong>
          <small>З першого кадру.</small>
          <div className={s.phoneProgress} />
        </div>
        <span className={s.formatNote}>Reels / TikTok / Shorts</span>
      </div>
    );
  if (kind === 'long')
    return (
      <div className={`${s.formatArt} ${s.longArt}`} aria-hidden="true">
        <span className={s.formatLabel}>16:9 / WIDE</span>
        <div className={s.wideFrame}>
          <span>РОЗМОВИ ПО СУТІ / 01</span>
          <strong>
            Більше
            <br />
            ніж слова.
          </strong>
          <div className={s.soundWave}>
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{ height: `${20 + ((i * 31) % 70)}%` }} />
            ))}
          </div>
        </div>
        <span className={s.formatNote}>YouTube / Подкасти / Інтерв’ю</span>
      </div>
    );
  return (
    <div className={`${s.formatArt} ${s.motionArt}`} aria-hidden="true">
      <span className={s.formatLabel}>1:1 / CAMPAIGN</span>
      <div className={s.motionFrame}>
        <span>ІДЕЯ В РУСІ</span>
        <Aperture />
        <strong>
          Варто
          <br />
          <em>побачити.</em>
        </strong>
      </div>
      <span className={s.formatNote}>Реклама / Motion / Адаптації</span>
    </div>
  );
}
