import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = 'default', ...props }, ref) => {
        return (
            <span
                ref={ref}
                className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
                    {
                        'bg-slate-100 text-slate-800': variant === 'default',
                        'bg-emerald-100 text-emerald-700': variant === 'success',
                        'bg-amber-100 text-amber-700': variant === 'warning',
                        'bg-red-100 text-red-700': variant === 'danger',
                        'bg-blue-100 text-blue-700': variant === 'info',
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Badge.displayName = 'Badge'

export { Badge }
