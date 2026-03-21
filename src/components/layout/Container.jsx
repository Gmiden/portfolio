import { uiStyles } from '../../lib/uiStyles'
import { cn } from '../../lib/cn'

export default function Container({ children, className = '' }) {
    return <div className={cn(uiStyles.container, className)}>{children}</div>
}