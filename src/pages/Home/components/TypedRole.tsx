import { useReducedMotion } from 'motion/react';
import { TypeAnimation } from 'react-type-animation';

import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/useLanguage';

/**
 * How long each title stays fully typed before it is erased, in milliseconds.
 */
const HOLD_MS = 2000;

/**
 * The portfolio owner's role, typed and erased in a loop with the other titles in
 * `profile.typedRoles`. Screen readers get the plain role instead of the
 * changing text; with reduced motion, only the plain role is shown.
 */
function TypedRole() {
    const { language } = useLanguage();
    const reduceMotion = useReducedMotion();
    const role = profile.role[language];

    if (reduceMotion) {
        return <span>{role}</span>;
    }

    const sequence = profile.typedRoles.flatMap((title) => [title[language], HOLD_MS]);

    return (
        <>
            <span className="sr-only">{role}</span>
            {/** The library reads `sequence` once, so remount when the language changes. */}
            <TypeAnimation
                key={language}
                aria-hidden="true"
                sequence={sequence}
                repeat={Infinity}
                speed={50}
                deletionSpeed={65}
                wrapper="span"
            />
        </>
    );
}

export default TypedRole;
