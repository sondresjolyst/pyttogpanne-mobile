import { render, screen } from '@testing-library/react-native';
import Markdown from './Markdown';

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }));

describe('Markdown httpsOnly', () => {
    it('shows a legal path as plain text', async () => {
        await render(<Markdown httpsOnly body={'[vilkår](/no/terms)'} />);
        expect(screen.queryByRole('link')).toBeNull();
        expect(screen.getByText('vilkår')).toBeTruthy();
    });

    it('shows a mailto link as plain text', async () => {
        await render(<Markdown httpsOnly body={'[post](mailto:a@b.no)'} />);
        expect(screen.queryByRole('link')).toBeNull();
        expect(screen.getByText('post')).toBeTruthy();
    });

    it('keeps an https link', async () => {
        await render(<Markdown httpsOnly body={'[side](https://a.no)'} />);
        expect(screen.getByRole('link')).toBeTruthy();
    });

    it('keeps legal links without the flag', async () => {
        await render(<Markdown body={'[vilkår](/no/terms)'} />);
        expect(screen.getByRole('link')).toBeTruthy();
    });
});
