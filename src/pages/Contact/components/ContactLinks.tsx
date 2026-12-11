import Github from '~icons/devicon/github';
import Gmail from '~icons/logos/google-gmail';
import Linkedin from '~icons/logos/linkedin-icon';
import Whatsapp from '~icons/logos/whatsapp-icon';

import { contactChannels } from '@/data/contact';
import type { TechnologyLogo } from '@/data/technologyLogos';
import { useLanguage } from '@/i18n/useLanguage';
import type { ContactChannelId } from '@/types/contact';

/**
 * Official logo, in its original colors, for each contact channel. GitHub's
 * logo is single-color, so it takes the text color and works in both themes.
 * Typed against ContactChannelId, so a new channel must add an entry.
 */
const channelLogos: Record<ContactChannelId, TechnologyLogo> = {
    email: { icon: Gmail },
    whatsapp: { icon: Whatsapp },
    linkedin: { icon: Linkedin },
    github: { icon: Github, monochrome: true },
};

/**
 * Row of clickable icons, one per contact channel.
 */
function ContactLinks() {
    const { text } = useLanguage();

    return (
        <ul className="flex flex-wrap gap-4">
            {contactChannels.map((channel) => {
                const logo = channelLogos[channel.id];
                const label = text.contact.channels[channel.id];

                return (
                    <li key={channel.id}>
                        <a
                            href={channel.href}
                            target={channel.id === 'email' ? undefined : '_blank'}
                            rel="noopener noreferrer"
                            aria-label={label}
                            title={label}
                            className="flex size-12 items-center justify-center border border-border bg-surface text-foreground transition-colors hover:border-accent"
                        >
                            <logo.icon
                                aria-hidden="true"
                                className={`size-[22px] ${logo.monochrome ? '[&_*]:fill-current' : ''}`}
                            />
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

export default ContactLinks;
