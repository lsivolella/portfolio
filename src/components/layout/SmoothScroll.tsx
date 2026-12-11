import 'lenis/dist/lenis.css';

import { ReactLenis, useLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';
import { useEffect } from 'react';

/**
 * Smooths wheel and anchor scrolling for the whole page with Lenis. Turned
 * off when the visitor asks the system for reduced motion, leaving the
 * browser's native scrolling.
 */
function SmoothScroll() {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return null;
    }

    return (
        <ReactLenis root options={{ autoRaf: true }}>
            <SmoothAnchors />
        </ReactLenis>
    );
}

/**
 * Animates same-page anchor links (`#section`) with Lenis. Lenis' own
 * `anchors` option does not cancel the browser's instant jump, so both
 * fight; here the jump is cancelled and the hash is set by hand. Lenis
 * honors the target's `scroll-margin`, so the sticky header still clears
 * section headings.
 */
function SmoothAnchors() {
    const lenis = useLenis();

    useEffect(() => {
        if (!lenis) {
            return;
        }

        function handleClick(event: MouseEvent): void {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
                return;
            }

            const link = (event.target as Element | null)?.closest('a[href^="#"]');
            const hash = link?.getAttribute('href');
            const target = hash && hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

            if (!lenis || !target) {
                return;
            }

            event.preventDefault();
            history.pushState(null, '', hash);
            lenis.scrollTo(target);
        }

        document.addEventListener('click', handleClick);

        return () => document.removeEventListener('click', handleClick);
    }, [lenis]);

    return null;
}

export default SmoothScroll;
