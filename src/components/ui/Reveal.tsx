import { m } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Props for Reveal.
 */
interface RevealProps {
    /** Content to reveal. */
    children: ReactNode;
    /** Delay before the animation starts, in milliseconds. */
    delay?: number;
    /** Extra classes appended to the wrapper. */
    className?: string;
}

/**
 * Fades and lifts its content into place the first time it scrolls into
 * view. With reduced motion enabled, only the fade plays (see MotionConfig
 * in App).
 */
function Reveal({ children, delay = 0, className = '' }: RevealProps) {
    return (
        <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: delay / 1000 }}
            className={className}
        >
            {children}
        </m.div>
    );
}

export default Reveal;
