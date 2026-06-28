import { SF_SYMBOLS, SYMBOL_SIZES, SFSymbolProps } from '@/lib/sf-symbols'

export function SFSymbol({
  name,
  size = 'md',
  weight = 'regular',
  color = 'currentColor',
  className = '',
  style = {},
}: SFSymbolProps) {
  const sizeValue = typeof size === 'number' ? size : SYMBOL_SIZES[size]
  const symbolName = SF_SYMBOLS[name]

  return (
    <svg
      className={`sf-symbol ${className}`}
      width={sizeValue}
      height={sizeValue}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        ...style,
      }}
      data-symbol={symbolName}
    >
      {/* SVG paths for common SF Symbols */}
      {renderSymbol(symbolName)}
    </svg>
  )
}

function renderSymbol(name: string) {
  const symbols: Record<string, JSX.Element> = {
    'star.fill': (
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" />
    ),
    'airplane': (
      <path d="M17 18L5 6M5 6l12-1M5 6l1 12" strokeLinecap="round" strokeLinejoin="round" />
    ),
    'car.fill': (
      <path d="M7 10h10M3 11h18v5H3zM5 16v2h14v-2M8 10L7 7c-0.5-1 0-2 1-2h8c1 0 1.5 1 1 2l-1 3" fill="currentColor" />
    ),
    'bolt.fill': (
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />
    ),
    'sparkles': (
      <g>
        <circle cx="6" cy="6" r="1" fill="currentColor" />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <circle cx="6" cy="18" r="1" fill="currentColor" />
        <circle cx="18" cy="18" r="1" fill="currentColor" />
      </g>
    ),
    'water.circle': (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-9c0-1.66-1.34-3-3-3s-3 1.34-3 3 1.34 3 3 3 3-1.34 3-3z" fill="currentColor" />
    ),
    'target': (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11 10.07 7.5 12 7.5s3.5 1.57 3.5 3.5z" fill="currentColor" />
    ),
    'document.text': (
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8M8 16h8" />
    ),
    'infinity': (
      <path d="M7 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4zm10 0c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" fill="currentColor" />
    ),
    'zap': (
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    ),
    'gearshape.fill': (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h4v-6h-4v6zm0-8h4V5h-4v4z" fill="currentColor" />
    ),
    'shield.fill': (
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" fill="currentColor" />
    ),
    'lock.fill': (
      <path d="M12 1C6.48 1 2 5.48 2 11v10h20V11c0-5.52-4.48-10-10-10zm0 2c4.41 0 8 3.59 8 8v2H4v-2c0-4.41 3.59-8 8-8zm-3 8h6v6H9v-6z" fill="currentColor" />
    ),
    'lock.open.fill': (
      <path d="M12 1C6.48 1 2 5.48 2 11v10h3v-9h14v9h3V11c0-5.52-4.48-10-10-10z" fill="currentColor" />
    ),
    'eye.fill': (
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="currentColor" />
    ),
    'checkmark.circle.fill': (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor" />
    ),
    'xmark.circle.fill': (
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 11L13 12.5 12.5 13l2.5 2.5-1.41 1.41L11 14.41l-2.5 2.5-1.41-1.41L9.59 13 7 10.5l1.41-1.41L11 11.59l2.5-2.5 1.41 1.41L12.41 12l2.5 2.5-1.41 1.41z" fill="currentColor" />
    ),
    'house.fill': (
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z" fill="currentColor" />
    ),
    'person.fill': (
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor" />
    ),
    'magnifyingglass': (
      <path d="M15.5 14h-.79l-.28-.27a6.471 6.471 0 0 0 1.48-5.34c0-3.59-2.91-6.5-6.5-6.5s-6.5 2.91-6.5 6.5 2.91 6.5 6.5 6.5c1.35 0 2.59-.41 3.63-1.11l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor" />
    ),
    'xmark': (
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" fill="currentColor" />
    ),
    'heart.fill': (
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor" />
    ),
    'trash.fill': (
      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-9l-1 1H5v2h14V4z" fill="currentColor" />
    ),
    'pencil': (
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor" />
    ),
    'chevron.left': (
      <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z" fill="currentColor" />
    ),
    'chevron.right': (
      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor" />
    ),
  }

  return symbols[name] || <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" />
}
