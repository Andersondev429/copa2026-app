export default function FlagIcon({ codigoIso, size = 24, className = '' }) {
  if (!codigoIso) return null
  const code = codigoIso.toLowerCase()
  const src = size > 48
    ? `https://flagcdn.com/w80/${code}.png`
    : `https://flagcdn.com/w40/${code}.png`
  return (
    <img
      src={src}
      width={size}
      alt=""
      aria-hidden="true"
      className={`inline-block rounded-sm flex-shrink-0 ${className}`}
      loading="lazy"
    />
  )
}
