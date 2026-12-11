import type { ReactNode } from 'react';

/**
 * Props for Tag.
 */
interface TagProps {
    /** Tag content, usually a technology name. */
    children: ReactNode;
    /** Optional icon shown before the content. */
    icon?: ReactNode;
}

/**
 * Small bordered label for a technology or a short attribute.
 */
function Tag({ children, icon }: TagProps) {
    return (
        <span className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-1">
            {icon}
            {children}
        </span>
    );
}

export default Tag;
