import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCatalog } from '../src/store/catalog';
import { LEGAL_KEYS, type LegalKey } from '../src/api/types';
import Markdown from '../src/components/Markdown';
import { isHttpsUrl } from '../src/components/markdownSyntax';
import { aboutForScreen } from '../src/about/content';
import { linkIcon } from '../src/about/linkIcon';
import { colors, radius, shadow, space, type, TAB_BAR_CLEARANCE } from '../src/theme/theme';

const MAKER = 'https://www.sjolystinnovation.no/';

const FALLBACK_TITLES: Record<LegalKey, string> = {
    terms: 'Vilkår',
    privacy: 'Personvern',
    cookies: 'Informasjonskapsler',
};

export default function AboutScreen() {
    const router = useRouter();
    const { legal, recipes, about, loaded } = useCatalog();
    const page = aboutForScreen(about, loaded);
    const sections = page?.sections ?? [];

    const titleOf = (key: LegalKey) => legal.find(page => page.key === key)?.title ?? FALLBACK_TITLES[key];

    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.page}>
            <View style={styles.hero}>
                <Image
                    source={require('../assets/splash-icon.png')}
                    style={styles.badge}
                    contentFit="contain"
                    accessibilityLabel="Pyttogpanne"
                />
                {page?.intro ? <Text style={styles.intro}>{page.intro}</Text> : null}
            </View>

            {sections.map(section => (
                <View key={section.id} style={styles.aboutSection}>
                    {section.title ? <Text style={styles.aboutTitle}>{section.title}</Text> : null}
                    {section.bodyMarkdown ? (
                        <View style={styles.textCard}>
                            <Markdown httpsOnly body={section.bodyMarkdown} />
                        </View>
                    ) : null}
                    {section.links.map(link => (
                        <Pressable
                            key={link.id}
                            onPress={() => {
                                if (isHttpsUrl(link.url)) Linking.openURL(link.url.trim()).catch(() => {});
                            }}
                            accessibilityRole="link"
                            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                        >
                            <Ionicons name={linkIcon(link.url)} size={20} color={colors.brown} />
                            <Text style={styles.rowText}>{link.label}</Text>
                            <Ionicons name="open-outline" size={18} color={colors.inkSoft} />
                        </Pressable>
                    ))}
                </View>
            ))}

            <Text style={styles.sectionTitle}>Vilkår og personvern</Text>
            <View style={styles.group}>
                {LEGAL_KEYS.map(key => (
                    <Pressable
                        key={key}
                        onPress={() => router.push(`/juridisk/${key}`)}
                        accessibilityRole="button"
                        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                    >
                        <Ionicons name="document-text-outline" size={20} color={colors.brown} />
                        <Text style={styles.rowText}>{titleOf(key)}</Text>
                        <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
                    </Pressable>
                ))}
            </View>

            <Text style={styles.note}>
                {recipes.length > 0
                    ? `${recipes.length} oppskrifter er lagret på telefonen og virker uten dekning.`
                    : 'Oppskriftene lagres på telefonen, så de virker uten dekning.'}
            </Text>

            <Pressable onPress={() => Linking.openURL(MAKER)} accessibilityRole="link" hitSlop={8}>
                <Text style={styles.credit}>Drives av Sjølyst Innovation AS</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: { backgroundColor: colors.paper },
    page: { padding: space.lg, paddingBottom: TAB_BAR_CLEARANCE, gap: space.md },
    hero: { alignItems: 'center', gap: space.md, paddingVertical: space.lg },
    badge: { width: 120, height: 120 },
    intro: { ...type.body, color: colors.inkSoft, textAlign: 'center' },
    aboutSection: { gap: space.md },
    aboutTitle: { ...type.heading, color: colors.ink, marginTop: space.lg },
    /** Section text sits in a card like the rows, so a long paragraph does not float on the page. */
    textCard: {
        backgroundColor: colors.white,
        borderRadius: radius.md,
        padding: space.lg,
        ...shadow.card,
    },
    sectionTitle: { ...type.heading, color: colors.ink, marginTop: space.lg },
    group: { gap: space.sm },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.md,
        backgroundColor: colors.white,
        borderRadius: radius.md,
        paddingHorizontal: space.lg,
        paddingVertical: space.lg,
        ...shadow.card,
    },
    pressed: { opacity: 0.9 },
    rowText: { ...type.bodyStrong, color: colors.ink, flex: 1 },
    note: { ...type.meta, color: colors.inkSoft, textAlign: 'center', marginTop: space.lg },
    credit: { ...type.meta, color: colors.inkSoft, textAlign: 'center', opacity: 0.7 },
});
