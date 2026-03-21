import Container from './Container'
import { uiStyles } from '../../lib/uiStyles'
import { cn } from '../../lib/cn'

export default function SectionBlock({ id, children, className = '', large = false }) {
    return (
        <section
            id={id}
            className={cn(large ? uiStyles.sectionSpacingLg : uiStyles.sectionSpacing, className)}
        >
            <Container>{children}</Container>
        </section>
    )
}