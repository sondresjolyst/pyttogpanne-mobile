import { BUILT_IN_ABOUT, aboutToShow, nextAbout } from './content';
import type { AboutPage } from '../api/types';

const old: AboutPage = { sections: [{ id: 1, title: 'Gammel', bodyMarkdown: null, links: [] }] };
const fresh: AboutPage = { sections: [{ id: 2, title: 'Ny', bodyMarkdown: 'Tekst', links: [] }] };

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
        const empty: AboutPage = { sections: [] };
        expect(aboutToShow(empty)).toBe(empty);
    });
});

describe('BUILT_IN_ABOUT', () => {
    it('is the seed content', () => {
        expect(BUILT_IN_ABOUT.sections).toHaveLength(1);
        const [section] = BUILT_IN_ABOUT.sections;
        expect(section.title).toBeNull();
        expect(section.bodyMarkdown).toBe('Turmat laget i én panne.');
        expect(section.links).toEqual([
            expect.objectContaining({ label: '@pyttogpanne', url: 'https://www.instagram.com/pyttogpanne/' }),
        ]);
    });
});
