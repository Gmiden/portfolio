import { cn } from '../../lib/cn'
import { uiStyles } from '../../lib/uiStyles'

export default function Button({
                                   children,
                                   href,
                                   onClick,
                                   variant = 'primary',
                                   className = '',
                                   target,
                                   rel,
                               }) {
    const styles = variant === 'secondary' ? uiStyles.secondaryButton : uiStyles.primaryButton
    const merged = cn(styles, className)

    if (href) {
        return (
            <a href={href} onClick={onClick} className={merged} target={target} rel={rel}>
                {children}
            </a>
        )
    }

    return (
        <button type="button" onClick={onClick} className={merged}>
            {children}
        </button>
    )
}