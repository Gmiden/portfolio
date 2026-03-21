import { cn } from '../../lib/cn'
import { uiStyles } from '../../lib/uiStyles'

export default function Panel({
                                  children,
                                  className = '',
                                  variant = 'default',
                              }) {
    const styles =
        variant === 'soft'
            ? uiStyles.softPanel
            : uiStyles.panel

    return <div className={cn(styles, className)}>{children}</div>
}