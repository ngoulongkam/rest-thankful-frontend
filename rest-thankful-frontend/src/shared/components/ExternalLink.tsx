import type { ReactNode } from 'react'

type ExternalLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

// A link to another website. It opens in a new tab, and:
// - rel="noopener noreferrer" stops the other site getting access to ours (security)
// - the hidden text tells screen reader users it opens a new tab (accessibility)
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {/* The space is outside the hidden span so the words never run together */}{' '}
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  )
}
