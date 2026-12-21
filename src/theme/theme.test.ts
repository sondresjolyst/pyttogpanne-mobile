import { fonts, type } from './theme';

const bundled: string[] = Object.values(fonts);

describe('type', () => {
    it.each(Object.entries(type))('%s names a bundled font', (_, style) => {
        expect(bundled).toContain(style.fontFamily);
    });

    it.each(Object.entries(type))('%s takes its weight from the font file, not fontWeight', (_, style) => {
        expect(style).not.toHaveProperty('fontWeight');
    });
});
