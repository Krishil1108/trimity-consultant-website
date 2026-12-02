import React, { useId } from 'react'

interface SocialIconProps {
  className?: string
}

/**
 * Official-style full-color circular Facebook icon (crisp SVG, borderless).
 */
export function FacebookIcon({ className = 'w-9 h-9' }: SocialIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="24" fill="#0866FF" />
      <path
        fill="#FFFFFF"
        d="M33.342 30.938l1.064-6.938H27.75v-4.501c0-1.9.93-3.75 3.911-3.75h3.026V9.843s-2.746-.469-5.372-.469c-5.482 0-9.065 3.323-9.065 9.338V24h-6.094v6.938h6.094v16.77a24.17 24.17 0 0 0 7.5 0v-16.77h5.592z"
      />
    </svg>
  )
}

/**
 * Official-style full-color gradient Instagram icon (crisp SVG, borderless).
 */
export function InstagramIcon({ className = 'w-9 h-9' }: SocialIconProps) {
  const uid = useId()
  const baseGrad = `ig-base-${uid}`
  const topGrad = `ig-top-${uid}`

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient
          id={baseGrad}
          cx="14"
          cy="49"
          r="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="18%" stopColor="#FF9A3C" />
          <stop offset="48%" stopColor="#FF365E" />
          <stop offset="78%" stopColor="#D62976" />
          <stop offset="100%" stopColor="#8F28B8" />
        </radialGradient>
        <radialGradient
          id={topGrad}
          cx="-2"
          cy="4"
          r="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B59E5" />
          <stop offset="55%" stopColor="#5E46D9" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#8F28B8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${baseGrad})`} />
      <rect width="48" height="48" rx="12" fill={`url(#${topGrad})`} />
      <rect
        x="10.5"
        y="10.5"
        width="27"
        height="27"
        rx="7.5"
        stroke="#FFFFFF"
        strokeWidth="3.2"
      />
      <circle cx="24" cy="24" r="6.6" stroke="#FFFFFF" strokeWidth="3.2" />
      <circle cx="32.2" cy="15.8" r="1.9" fill="#FFFFFF" />
    </svg>
  )
}

/**
 * Official-style full-color LinkedIn badge icon (crisp SVG, borderless).
 */
export function LinkedInIcon({ className = 'w-9 h-9' }: SocialIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="10" fill="#0A66C2" />
      <circle cx="13.8" cy="13.8" r="3.2" fill="#FFFFFF" />
      <rect x="11" y="19.5" width="5.6" height="17.8" rx="0.5" fill="#FFFFFF" />
      <path
        fill="#FFFFFF"
        d="M20.8 19.5h5.3v2.5h.1c.75-1.4 2.6-2.9 5.3-2.9 5.65 0 6.7 3.7 6.7 8.55v9.65h-5.6v-8.55c0-2.05-.05-4.65-2.85-4.65-2.85 0-3.3 2.2-3.3 4.5v8.7h-5.65V19.5z"
      />
    </svg>
  )
}
