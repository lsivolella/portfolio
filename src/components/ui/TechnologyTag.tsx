import Tag from '@/components/ui/Tag';
import { technologyLogos } from '@/data/technologyLogos';

/**
 * Props for TechnologyTag.
 */
interface TechnologyTagProps {
    /** Technology name, as written in the data; also used to find its logo. */
    name: string;
}

/**
 * Tag with a technology's official logo before its name. Single-color logos
 * take the text color; the others keep their original colors. A technology
 * without a logo shows just its name.
 */
function TechnologyTag({ name }: TechnologyTagProps) {
    const logo = technologyLogos[name];

    const icon = logo && (
        <logo.icon
            aria-hidden="true"
            className={`size-4 shrink-0 ${logo.monochrome ? '[&_*]:fill-current' : ''}`}
        />
    );

    return <Tag icon={icon}>{name}</Tag>;
}

export default TechnologyTag;
