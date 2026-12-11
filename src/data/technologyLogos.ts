import type { ComponentType, SVGProps } from 'react';
import Angular from '~icons/devicon/angular';
import Bootstrap from '~icons/devicon/bootstrap';
import Chartjs from '~icons/devicon/chartjs';
import Csharp from '~icons/devicon/csharp';
import Css from '~icons/devicon/css3';
import Docker from '~icons/devicon/docker';
import DotNet from '~icons/devicon/dotnetcore';
import Flyway from '~icons/devicon/flyway';
import Git from '~icons/devicon/git';
import Github from '~icons/devicon/github';
import Html from '~icons/devicon/html5';
import Java from '~icons/devicon/java';
import Javascript from '~icons/devicon/javascript';
import Json from '~icons/devicon/json';
import Materialui from '~icons/devicon/materialui';
import Mongodb from '~icons/devicon/mongodb';
import Nodejs from '~icons/devicon/nodejs';
import Postgresql from '~icons/devicon/postgresql';
import ReactLogo from '~icons/devicon/react';
import Render from '~icons/devicon/render';
import Springboot from '~icons/devicon/springboot';
import Tailwindcss from '~icons/devicon/tailwindcss';
import Typescript from '~icons/devicon/typescript';
import Unity from '~icons/devicon/unity';
import Vercel from '~icons/devicon/vercel';
import Vite from '~icons/devicon/vite';
import Websocket from '~icons/logos/websocket';

/**
 * An icon component that accepts SVG props such as `className`.
 */
export type TechnologyIcon = ComponentType<SVGProps<SVGSVGElement>>;

/**
 * A technology's logo and how to color it.
 */
export interface TechnologyLogo {
    /** The logo itself. */
    icon: TechnologyIcon;
    /**
     * The official logo is a single dark color (GitHub, Vercel...). It is then
     * drawn in the text color, so it stays visible in the dark theme.
     */
    monochrome?: boolean;
}

/**
 * Official logo, in its original colors, for each technology, keyed by the
 * name exactly as it is written in the projects and skills data. Logos come
 * from Devicon, or from the Logos set when Devicon has none. Concepts with no
 * official logo (SQL, REST APIs), or whose logo exists only with the name
 * written in it (Leaflet), have no entry and are shown as text only.
 */
export const technologyLogos: Record<string, TechnologyLogo> = {
    '.NET': { icon: DotNet },
    'ASP.NET Core': { icon: DotNet },
    'Angular': { icon: Angular },
    'Bootstrap': { icon: Bootstrap },
    'C#': { icon: Csharp },
    'CSS': { icon: Css },
    'Chart.js': { icon: Chartjs },
    'Docker': { icon: Docker },
    'Flyway': { icon: Flyway },
    'Git': { icon: Git },
    'GitHub': { icon: Github, monochrome: true },
    'HTML': { icon: Html },
    'JSON Server': { icon: Json },
    'Java': { icon: Java },
    'JavaScript': { icon: Javascript },
    'Material UI': { icon: Materialui },
    'MongoDB': { icon: Mongodb },
    'Node.js': { icon: Nodejs },
    'PostgreSQL': { icon: Postgresql },
    'React': { icon: ReactLogo },
    'Render': { icon: Render, monochrome: true },
    'Spring Boot': { icon: Springboot },
    'Tailwind CSS': { icon: Tailwindcss },
    'TypeScript': { icon: Typescript },
    'Unity': { icon: Unity, monochrome: true },
    'Vercel': { icon: Vercel, monochrome: true },
    'Vite': { icon: Vite },
    'WebSocket': { icon: Websocket, monochrome: true },
};
