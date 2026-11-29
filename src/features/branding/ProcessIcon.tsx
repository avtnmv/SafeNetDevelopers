import { useId } from 'react';

export function ProcessIcon({ index }: { index: number }) {
  const id = useId();
  const colors = [
    ['#ffab82', '#ff668e'],
    ['#7af5a6', '#1adbd9'],
    ['#9ce9ff', '#609aff'],
  ][index];

  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {index === 0 && [0, 90, 180, 270].map((angle) => (
          <path key={angle} transform={`rotate(${angle} 24 24)`} d="M25 20C17 15 21 3 33 1C45-1 47 4 39 12L29 21C27 23 26 22 25 20Z" />
        ))}
        {index === 1 && [0, 90, 180, 270].map((angle) => (
          <path key={angle} transform={`rotate(${angle} 24 24)`} d="M17 16C17 7.7 23.7 1 32 1S47 7.7 47 16H17Z" />
        ))}
        {index === 2 && (
          <path d="M1 3H13C13 9.1 17.9 14 24 14S35 9.1 35 3H47C47 12 41.8 19.8 34.3 24C41.8 28.2 47 36 47 45H35C35 38.9 30.1 34 24 34S13 38.9 13 45H1C1 36 6.2 28.2 13.7 24C6.2 19.8 1 12 1 3Z" />
        )}
      </g>
    </svg>
  );
}
