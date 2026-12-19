export type LinkIcon = 'logo-instagram' | 'logo-facebook' | 'logo-youtube' | 'globe-outline';

const SITES: { domain: string; icon: LinkIcon }[] = [
    { domain: 'instagram.com', icon: 'logo-instagram' },
    { domain: 'facebook.com', icon: 'logo-facebook' },
    { domain: 'youtube.com', icon: 'logo-youtube' },
    { domain: 'youtu.be', icon: 'logo-youtube' },
];

/** The icon for a link button, chosen by host. Anything unknown gets a globe. */
export function linkIcon(url: string): LinkIcon {
    let host: string;
    try {
        host = new URL(url).hostname.toLowerCase();
    } catch {
        return 'globe-outline';
    }

    const site = SITES.find(({ domain }) => host === domain || host.endsWith(`.${domain}`));
    return site?.icon ?? 'globe-outline';
}
