import { BUILT_IN_ABOUT, aboutForScreen, aboutToShow, nextAbout, normalizeAbout } from './content';
import type { AboutPage } from '../api/types';

const old: AboutPage = { intro: null, sections: [{ id: 1, title: 'Gammel', bodyMarkdown: null, links: [] }] };
const fresh: AboutPage = { intro: 'Hei', sections: [{ id: 2, title: 'Ny', bodyMarkdown: 'Tekst', links: [] }] };

describe('nextAbout', () => {
    it('keeps the previous page when the fetch failed', () => {
        expect(nextAbout(old, null)).toBe(old);
    });

    it('takes the fetched page when there is one', () => {
        expect(nextAbout(old, fresh)).toBe(fresh);
        expect(nextAbout(null, fresh)).toBe(fresh);
    });

    it('stays empty when there is nothing at all', () => {
        expect(nextAbout(null, null)).toBeNull();
    });
});

describe('aboutToShow', () => {
    it('shows the built-in content when nothing is cached', () => {
        expect(aboutToShow(null)).toEqual(BUILT_IN_ABOUT);
    });

    it('shows an empty page when the owner cleared it on purpose', () => {
        const empty: AboutPage = { intro: null, sections: [] };
        expect(aboutToShow(empty)).toBe(empty);
    });
});

describe('BUILT_IN_ABOUT', () => {
    it('is the seed content', () => {
        expect(BUILT_IN_ABOUT.intro).toBe('Turmat laget i én panne.');
        expect(BUILT_IN_ABOUT.sections).toHaveLength(1);
        const [section] = BUILT_IN_ABOUT.sections;
        expect(section.title).toBeNull();
        expect(section.bodyMarkdown).toBeNull();
        expect(section.links).toEqual([
            expect.objectContaining({ label: '@pyttogpanne', url: 'https://www.instagram.com/pyttogpanne/' }),
        ]);
    });
});

describe('aboutToShow intro', () => {
    it('keeps the intro of a cached page, also an empty one', () => {
        expect(aboutToShow(fresh).intro).toBe('Hei');
        expect(aboutToShow({ intro: null, sections: [] }).intro).toBeNull();
    });
});

describe('normalizeAbout', () => {
    it('treats a missing intro as null', () => {
        expect(normalizeAbout({ sections: [] })).toEqual({ intro: null, sections: [] });
    });

    it('keeps an intro and turns a blank one into null', () => {
        expect(normalizeAbout({ intro: 'Hei', sections: [] }).intro).toBe('Hei');
        expect(normalizeAbout({ intro: '   ', sections: [] }).intro).toBeNull();
    });
});

describe('aboutForScreen', () => {
    it('shows nothing until the cache is read', () => {
        expect(aboutForScreen(null, false)).toBeNull();
        expect(aboutForScreen(fresh, false)).toBeNull();
    });

    it('shows the cached page, or the built-in one, once loaded', () => {
        expect(aboutForScreen(fresh, true)).toBe(fresh);
        expect(aboutForScreen(null, true)).toEqual(BUILT_IN_ABOUT);
    });
});
