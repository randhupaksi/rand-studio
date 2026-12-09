import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link className={cn('brand', className)} to="/" aria-label="Home RandStudio">
      <img
        className="brand-mark"
        src="/favicon.svg"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
      />
      <span>RandStudio</span>
    </Link>
  )
}
