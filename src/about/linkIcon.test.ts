import { linkIcon } from './linkIcon';

describe('linkIcon', () => {
    it('picks the icon of a known site', () => {
        expect(linkIcon('https://www.instagram.com/pyttogpanne/')).toBe('logo-instagram');
        expect(linkIcon('https://m.facebook.com/x')).toBe('logo-facebook');
        expect(linkIcon('https://youtu.be/x')).toBe('logo-youtube');
        expect(linkIcon('https://www.youtube.com/@x')).toBe('logo-youtube');
    });

    it('falls back to a globe for other hosts and for text that is not a url', () => {
        expect(linkIcon('https://notinstagram.com')).toBe('globe-outline');
        expect(linkIcon('not a url')).toBe('globe-outline');
    });
});
