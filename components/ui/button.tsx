import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                className={cn(
                    'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
                    {
                        'bg-slate-800 text-white hover:bg-slate-700 focus:ring-slate-500 hover:shadow-lg hover:scale-[1.02]':
                            variant === 'primary',
                        'bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-300':
                            variant === 'secondary',
                        'border-2 border-slate-300 bg-transparent text-slate-700 hover:bg-slate-50 focus:ring-slate-300':
                            variant === 'outline',
                        'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400':
                            variant === 'destructive',
                        'bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-200':
                            variant === 'ghost',
                        'px-3 py-1.5 text-sm': size === 'sm',
                        'px-4 py-2 text-sm': size === 'md',
                        'px-6 py-3 text-base': size === 'lg',
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = 'Button'

export { Button }
