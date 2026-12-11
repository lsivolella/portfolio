import picture from '@/assets/images/profile_picture.jpg';
import type { Profile } from '@/types/profile';

/**
 * Personal information shown in the Home hero and across the site.
 */
export const profile: Profile = {
    name: 'Lucas Sivolella',
    picture,
    role: {
        en: 'Software Engineer',
        pt: 'Engenheiro de Software',
    },
    typedRoles: [
        { en: 'Software Engineer', pt: 'Engenheiro de Software' },
        { en: 'Full-Stack Developer', pt: 'Desenvolvedor Full-Stack' },
        { en: 'Game Developer', pt: 'Desenvolvedor de Jogos' },
    ],
    location: {
        en: 'Belo Horizonte, Brazil',
        pt: 'Belo Horizonte, Brasil',
    },
    summary: {
        en: 'Software developer with more than 5 years of experience working with C# and Unity for international teams. My current focus is the development of enterprise web and mobile systems.',
        pt: 'Desenvolvedor de software com mais de 5 anos de experiência trabalhando com C# e Unity para equipes internacionais. Meu foco atual é o desenvolvimento de sistemas corporativos web e mobile.',
    },
};