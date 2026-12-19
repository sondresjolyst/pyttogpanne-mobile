import type { AboutPage } from '../api/types';

/** What the screen shows before the first successful fetch, so a first start without signal is not empty. */
export const BUILT_IN_ABOUT: AboutPage = {
    intro: 'Turmat laget i én panne.',
    sections: [
        {
            id: 0,
            title: null,
            bodyMarkdown: null,
            links: [{ id: 0, label: '@pyttogpanne', url: 'https://www.instagram.com/pyttogpanne/' }],
        },
    ],
};

/** A page from the cache or the api with the intro made safe: missing or blank becomes null. */
export function normalizeAbout(page: Omit<AboutPage, 'intro'> & { intro?: string | null }): AboutPage {
    const intro = page.intro?.trim();
    return { ...page, intro: intro ? intro : null };
}

/** A fetched page replaces the cached one. A failed fetch, passed as null, keeps what we had. */
export function nextAbout(previous: AboutPage | null, fetched: AboutPage | null): AboutPage | null {
    return fetched ?? previous;
}

/** The cached page, even an empty one the owner saved on purpose. Built-in only when nothing is cached. */
export function aboutToShow(cached: AboutPage | null): AboutPage {
    return cached ?? BUILT_IN_ABOUT;
}

/** Nothing until the cache has been read, so the built-in text does not flash before the saved one. */
export function aboutForScreen(cached: AboutPage | null, loaded: boolean): AboutPage | null {
    return loaded ? aboutToShow(cached) : null;
}
