import { Platform } from 'react-native';

export const colors = {
    /** Warm paper, the ground everything sits on. */
    paper: '#FAF6EC',
    paperSunk: '#F0E9D8',
    ink: '#2A2017',
    inkSoft: '#6F6152',
    brown: '#4A3726',
    brownSoft: '#6B513A',
    ember: '#C0431C',
    emberSoft: '#F0D9CE',
    moss: '#5A6B4A',
    line: '#E6DCC6',
    white: '#FFFFFF',
} as const;

export const space = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
} as const;

export const radius = {
    sm: 10,
    md: 18,
    lg: 28,
    pill: 999,
} as const;

/**
 * The font a family name points at differs by platform: iOS finds a bundled font by the
 * PostScript name inside the file, Android by the file name.
 */
const font = (postScriptName: string, fileName: string) =>
    Platform.select({ ios: postScriptName, default: fileName });

/**
 * A serif for the things a reader lingers on, a sans for everything functional. These are the
 * fonts Android ships (Noto Serif and Roboto), bundled into the app by the expo-font plugin in
 * app.json so iOS looks the same and nothing loads before the app can be used offline.
 * One file per weight: Android does not pick a weight from fontWeight for a bundled font.
 */
export const fonts = {
    serifBold: font('NotoSerif-Bold', 'NotoSerif_700Bold'),
    sans: font('Roboto-Regular', 'Roboto_400Regular'),
    sansMedium: font('Roboto-Medium', 'Roboto_500Medium'),
    sansSemiBold: font('Roboto-SemiBold', 'Roboto_600SemiBold'),
    sansBold: font('Roboto-Bold', 'Roboto_700Bold'),
    sansExtraBold: font('Roboto-ExtraBold', 'Roboto_800ExtraBold'),
} as const;

export const type = {
    display: { fontFamily: fonts.serifBold, fontSize: 30, lineHeight: 38 },
    title: { fontFamily: fonts.serifBold, fontSize: 21, lineHeight: 28 },
    heading: { fontFamily: fonts.sansBold, fontSize: 17, lineHeight: 22 },
    body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 25 },
    bodyStrong: { fontFamily: fonts.sansSemiBold, fontSize: 16, lineHeight: 25 },
    meta: { fontFamily: fonts.sansMedium, fontSize: 13, lineHeight: 18 },
} as const;

/** Warm shadows rather than grey ones: a grey shadow on warm paper reads as dirt. */
export const shadow = {
    card: {
        shadowColor: '#4A3726',
        shadowOpacity: 0.1,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    float: {
        shadowColor: '#2A2017',
        shadowOpacity: 0.22,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
        elevation: 12,
    },
} as const;

/** Height the floating tab bar needs, so scrollable content can clear it. */
export const TAB_BAR_CLEARANCE = 96;
