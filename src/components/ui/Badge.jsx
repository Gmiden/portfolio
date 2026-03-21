import { cn } from '../../lib/cn'
import { uiStyles } from '../../lib/uiStyles'

export default function Badge({ children, className = '', variant = 'default' }) {
    const style = variant === 'tech' ? uiStyles.techBadge : uiStyles.badge
    return <span className={cn(style, className)}>{children}</span>
}