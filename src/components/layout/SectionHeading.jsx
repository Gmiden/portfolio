import { uiStyles } from '../../lib/uiStyles'
import { cn } from '../../lib/cn'

export default function SectionHeading({ title, description, centered = false }) {
    return (
        <div className={cn(centered && 'text-center')}>
            <h3 className={uiStyles.heading}>{title}</h3>
            {description ? (
                <p className={cn('mt-2 max-w-2xl', uiStyles.subText, centered && 'mx-auto')}>
                    {description}
                </p>
            ) : null}
        </div>
    )
}