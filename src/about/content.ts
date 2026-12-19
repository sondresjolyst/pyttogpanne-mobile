import type { AboutPage } from '../api/types';

/** What the screen shows before the first successful fetch, so a first start without signal is not empty. */
export const BUILT_IN_ABOUT: AboutPage = {
    sections: [
        {
            id: 0,
            title: null,
            bodyMarkdown: 'Turmat laget i én panne.',
            links: [{ id: 0, label: '@pyttogpanne', url: 'https://www.instagram.com/pyttogpanne/' }],
        },
    ],
};

/** A fetched page replaces the cached one. A failed fetch, passed as null, keeps what we had. */
export function nextAbout(previous: AboutPage | null, fetched: AboutPage | null): AboutPage | null {
    return fetched ?? previous;
}

/** The cached page, even an empty one the owner saved on purpose. Built-in only when nothing is cached. */
export function aboutToShow(cached: AboutPage | null): AboutPage {
    return cached ?? BUILT_IN_ABOUT;
}
