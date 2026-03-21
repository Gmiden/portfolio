import { cn } from '../../lib/cn'
import { uiStyles } from '../../lib/uiStyles'

export default function Card({ children, className = '', interactive = false }) {
    return (
        <div className={cn(interactive ? uiStyles.cardInteractive : uiStyles.card, className)}>
            {children}
        </div>
    )
}