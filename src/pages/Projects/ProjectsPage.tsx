import { m, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';

import Container from '@/components/ui/Container';
import { projects } from '@/data/projects';
import { useLanguage } from '@/i18n/useLanguage';
import { sortByStartDesc } from '@/lib/period';

import Reveal from '@/components/ui/Reveal';
import ProjectCard from './components/ProjectCard';

/**
 * Projects page: a vertical timeline of projects, most recent first. An
 * accent line fills the timeline as the visitor scrolls through it.
 */
function ProjectsPage() {
    const { text } = useLanguage();
    const timelineRef = useRef<HTMLOListElement>(null);

    /** 0 when the timeline top reaches 60% of the viewport, 1 when its end does. */
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 60%', 'end 60%'],
    });
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    return (
        <Container className="py-12">
            <h1 className="font-display text-4xl">{text.projects.title}</h1>
            <p className="mt-4 max-w-prose text-lg">{text.projects.intro}</p>

            <ol
                ref={timelineRef}
                className="relative mt-12 space-y-12 border-l-2 border-border pl-8"
            >
                {/** Progress line drawn over the border, growing from the top. */}
                <m.span
                    aria-hidden="true"
                    style={{ scaleY: progress }}
                    className="absolute top-0 bottom-0 -left-0.5 w-0.5 origin-top bg-accent"
                />

                {sortByStartDesc(projects).map((project) => (
                    <li key={project.id} className="relative">
                        {/** Timeline dot, centered on the vertical line. */}
                        <m.span
                            aria-hidden="true"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, margin: '0px 0px -40% 0px' }}
                            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                            className="absolute top-2 -left-[calc(2rem+0.5rem+1px)] size-4 rounded-full bg-accent"
                        />
                        <Reveal>
                            <ProjectCard project={project} />
                        </Reveal>
                    </li>
                ))}
            </ol>
        </Container>
    );
}

export default ProjectsPage;
