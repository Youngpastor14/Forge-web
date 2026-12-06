import { Link } from 'react-router-dom'

interface BrandIconProps {
  className?: string
  variant?: 'dark' | 'blue' | 'white'
}

export function BrandIcon({ className = 'w-8 h-8', variant = 'dark' }: BrandIconProps) {
  const fillColor =
    variant === 'blue'
      ? '#1557FF'
      : variant === 'white'
        ? '#FFFFFF'
        : '#0D1117'

  return (
    <svg
      viewBox="814 411 231 283"
      className={`${className} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill={fillColor}
        d="M814.12,479V413.86A2.9,2.9,0,0,1,817,411h35.81a2.92,2.92,0,0,1,2.92,2.85c.16,10.05-.08,20.11.09,30,.26.28.33.36.41.43s.15.16.24.19a5.33,5.33,0,0,0,.93.16h144a8.78,8.78,0,0,0,1.29-.29c.3-3.56.08-7.22.13-10.86s0-7.39,0-11.08V414a2.89,2.89,0,0,1,2.73-2.89c7.75-.45,29.2-.57,37.47-.21a2.89,2.89,0,0,1,2.77,2.9V479a2.91,2.91,0,0,1-2.84,2.91c-24.64.5-201.23.61-226,.08A2.9,2.9,0,0,1,814.12,479Z"
      />
      <path
        fill={fillColor}
        d="M910.49,693.32c-1.53.08-2.55.17-3.55.17-17.61,0-35.22,0-52.83.07a5.19,5.19,0,0,1-5.22-3c-9.15-16.38-18.41-32.7-27.64-49-.63-1.1-1.28-2.18-2.08-3.55,2.25-3,4.51-6,6.84-8.93l31.65-40.27q13-16.53,26-33.07a5.14,5.14,0,0,1,4.51-2.24q58.53.07,117.07,0c.81,0,1.64.11,2.74.19a13.39,13.39,0,0,1-.84,1.82c-7.66,11.24-15.4,22.42-22.93,33.73a5.65,5.65,0,0,1-5.41,2.77c-22.78,0-45.55.06-68.33,0a6.44,6.44,0,0,0-6.18,3.21q-13,19.62-26.41,39c-1.68,2.43-1.52,4.06,0,6.42C888,656.76,898,673,908.06,689.2,908.84,690.44,909.54,691.69,910.49,693.32Z"
      />
      <path
        fill={fillColor}
        d="M935.91,691.54c36.31-53.31,72.26-106.07,108.2-158.85a1.1,1.1,0,0,1,2,.61q.06,79.34,0,158.86a1.1,1.1,0,0,1-1.1,1.1H936.83A1.1,1.1,0,0,1,935.91,691.54Z"
      />
      <path
        fill={fillColor}
        d="M853.3,565.48l-38.8-64.25h229.27c-1.19,1.88-2.21,3.55-3.3,5.15-6.16,9.07-12.39,18.08-18.48,27.19a5.44,5.44,0,0,1-5.14,2.75q-42.57-.06-85.12,0c-17.83,0-35.66.08-53.48,0a6.35,6.35,0,0,0-6,3.11c-5.71,8.23-11.69,16.26-17.57,24.36C854.4,564.26,854,564.64,853.3,565.48Z"
      />
      <path
        fill={fillColor}
        d="M897.15,639.43a2.08,2.08,0,0,1,.06-2.35c3.85-5.33,7.57-10.51,11.31-15.69,2.11-2.9,4.35-5.7,6.29-8.71a5.33,5.33,0,0,1,5.15-2.75c14,.11,28,.05,42.09.05h3.36a2.08,2.08,0,0,1,1.78,3.17c-7.36,11.8-34.55,52.26-42.75,63.59a2.09,2.09,0,0,1-3.45-.1C913,664.23,905.14,651.93,897.15,639.43Z"
      />
    </svg>
  )
}

interface BrandLogoProps {
  to?: string
  className?: string
  iconClassName?: string
  textClassName?: string
  variant?: 'dark' | 'blue' | 'white'
  onClick?: () => void
}

export default function BrandLogo({
  to = '/',
  className = 'flex items-center gap-3 group',
  iconClassName = 'w-[28px] h-[28px]',
  textClassName = 'font-display font-bold text-[16px] tracking-[0.06em] uppercase leading-none select-none',
  variant = 'dark',
  onClick,
}: BrandLogoProps) {
  const textColor =
    variant === 'white'
      ? 'text-white'
      : variant === 'blue'
        ? 'text-forge-blue'
        : 'text-forge-ink'

  const content = (
    <>
      <BrandIcon className={iconClassName} variant={variant} />
      <span className={`${textClassName} ${textColor}`}>Fortex Forge</span>
    </>
  )

  if (to) {
    return (
      <Link
        to={to}
        className={className}
        onClick={onClick}
        aria-label="Fortex Forge — Home"
      >
        {content}
      </Link>
    )
  }

  return <div className={className}>{content}</div>
}
