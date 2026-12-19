import { api, fetchAbout } from './client';

describe('fetchAbout', () => {
    afterEach(() => jest.restoreAllMocks());

    it('returns a valid page', async () => {
        const page = { intro: null, sections: [] };
        jest.spyOn(api, 'get').mockResolvedValue({ data: page });
        await expect(fetchAbout()).resolves.toEqual(page);
    });

    it('treats a missing intro as null', async () => {
        jest.spyOn(api, 'get').mockResolvedValue({ data: { sections: [] } });
        await expect(fetchAbout()).resolves.toEqual({ intro: null, sections: [] });
    });

    it('rejects a 200 that is not an about page', async () => {
        const get = jest.spyOn(api, 'get');
        get.mockResolvedValue({ data: '<html>Logg inn</html>' });
        await expect(fetchAbout()).rejects.toThrow();
        get.mockResolvedValue({ data: {} });
        await expect(fetchAbout()).rejects.toThrow();
        get.mockResolvedValue({ data: null });
        await expect(fetchAbout()).rejects.toThrow();
    });
});
