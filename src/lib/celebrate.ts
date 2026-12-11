/**
 * Theme variables whose colors the confetti uses.
 */
const CONFETTI_COLOR_VARIABLES = ['--theme-accent', '--theme-highlight', '--theme-foreground'];

/**
 * Fires a short burst of confetti in the active theme's colors. The library
 * is loaded on first use, so it stays out of the main bundle, and it does
 * nothing when the visitor asks the system for reduced motion.
 */
export async function celebrate(): Promise<void> {
    const { confetti } = await import('@tsparticles/confetti');

    const rootStyle = getComputedStyle(document.documentElement);
    const colors = CONFETTI_COLOR_VARIABLES
        .map((variable) => rootStyle.getPropertyValue(variable).trim())
        .filter(Boolean);

    await confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.7 },
        colors,
        disableForReducedMotion: true,
    });
}
