import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    TextInput,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Colors from '../theme/colors';
import { COUNTRIES } from '../data/mockData';

const LANGUAGES = ['English', 'العربية', 'Urdu', 'Français', 'Bahasa'];

const OnboardingScreen = ({ navigation }: any) => {
    const [countries, setCountries] = useState(COUNTRIES);
    const [search, setSearch] = useState('');
    const [selectedLang, setSelectedLang] = useState('English');

    const filtered = countries.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()),
    );

    const toggleCountry = (id: string) => {
        setCountries(prev =>
            prev.map(c => ({ ...c, selected: c.id === id ? true : false })),
        );
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceContainerLowest} />
            {/* Header hero */}
            <View style={styles.hero}>
                <View style={styles.patternOverlay} />
                <View style={styles.heroOrb} />
                <View style={styles.heroContent}>
                    <Text style={styles.heroTitle}>Where are you located?</Text>
                    <Text style={styles.heroSubtitle}>
                        Discover halal food and prayer spaces tailored to your region.
                    </Text>
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Use location button */}
                <TouchableOpacity style={styles.locationBtn}>
                    <View style={styles.locationBtnLeft}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <Text style={styles.locationBtnText}>Use my current location</Text>
                    </View>
                    <Text style={styles.chevron}>›</Text>
                </TouchableOpacity>

                {/* Search */}
                <View style={styles.searchWrapper}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search country..."
                        placeholderTextColor={Colors.outline}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                {/* Country list */}
                {filtered.map(country => (
                    <TouchableOpacity
                        key={country.id}
                        style={[styles.countryRow, country.selected && styles.countryRowSelected]}
                        onPress={() => toggleCountry(country.id)}
                    >
                        <View style={styles.countryLeft}>
                            <View style={styles.flagBox}>
                                <Text style={styles.flagEmoji}>{country.flag}</Text>
                            </View>
                            <View>
                                <Text style={[styles.countryName, country.selected && styles.countryNameSelected]}>
                                    {country.name}
                                </Text>
                                <Text style={[styles.muslimCount, country.selected && styles.muslimCountSelected]}>
                                    {country.muslims} Muslims
                                </Text>
                            </View>
                        </View>
                        <View style={[styles.radio, country.selected && styles.radioSelected]}>
                            {country.selected && <View style={styles.radioDot} />}
                        </View>
                    </TouchableOpacity>
                ))}

                {/* Language picker */}
                <View style={styles.langSection}>
                    <Text style={styles.langTitle}>PREFERRED LANGUAGE</Text>
                    <View style={styles.langRow}>
                        {LANGUAGES.map(lang => (
                            <TouchableOpacity
                                key={lang}
                                style={[styles.langChip, lang === selectedLang && styles.langChipActive]}
                                onPress={() => setSelectedLang(lang)}
                            >
                                <Text style={[styles.langText, lang === selectedLang && styles.langTextActive]}>
                                    {lang}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View style={{ height: 120 }} />
            </ScrollView>

            {/* CTA */}
            <View style={styles.ctaBar}>
                <TouchableOpacity
                    style={styles.ctaBtn}
                    onPress={() => navigation.replace('Main')}
                >
                    <Text style={styles.ctaText}>Continue  →</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.surfaceContainerLowest },
    hero: {
        height: 240,
        backgroundColor: Colors.surfaceContainerLow,
        justifyContent: 'flex-end',
        overflow: 'hidden',
        paddingBottom: 28,
        paddingHorizontal: 24,
    },
    patternOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.4,
    },
    heroOrb: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: Colors.primaryFixed,
        opacity: 0.15,
        top: -120,
        right: -80,
    },
    heroContent: { zIndex: 2 },
    heroTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: Colors.onSurface,
        letterSpacing: -0.5,
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 14,
        color: Colors.onSurfaceVariant,
        fontWeight: '500',
        lineHeight: 20,
    },
    content: { flex: 1, paddingHorizontal: 20 },
    locationBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: `${Colors.primary}0D`,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginTop: 20,
        marginBottom: 12,
    },
    locationBtnLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    locationIcon: { fontSize: 18 },
    locationBtnText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
    chevron: { fontSize: 22, color: Colors.primary, opacity: 0.5 },
    searchWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLow,
        borderRadius: 12,
        paddingHorizontal: 14,
        marginBottom: 12,
    },
    searchIcon: { fontSize: 16, marginRight: 8 },
    searchInput: { flex: 1, height: 46, fontSize: 14, color: Colors.onSurface },
    countryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}25`,
        backgroundColor: Colors.surfaceContainerLowest,
        marginBottom: 8,
    },
    countryRowSelected: {
        borderColor: `${Colors.primary}33`,
        backgroundColor: `${Colors.primaryContainer}0D`,
        borderWidth: 2,
    },
    countryLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    flagBox: {
        width: 42,
        height: 30,
        borderRadius: 6,
        backgroundColor: Colors.surfaceContainerLow,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    flagEmoji: { fontSize: 22 },
    countryName: { fontSize: 14, fontWeight: '700', color: Colors.onSurface },
    countryNameSelected: { color: Colors.primary },
    muslimCount: {
        fontSize: 10,
        fontWeight: '600',
        color: Colors.outline,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginTop: 2,
    },
    muslimCountSelected: { color: Colors.primary, fontWeight: '700' },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: Colors.outlineVariant,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioSelected: { borderColor: Colors.primary },
    radioDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.primary,
    },
    langSection: { marginTop: 16 },
    langTitle: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.outline,
        letterSpacing: 1,
        marginBottom: 10,
        paddingHorizontal: 4,
    },
    langRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    langChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 99,
        backgroundColor: Colors.surfaceContainer,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}30`,
    },
    langChipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
    },
    langText: { fontSize: 12, fontWeight: '600', color: Colors.onSurfaceVariant },
    langTextActive: { color: Colors.onPrimary, fontWeight: '700' },
    ctaBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        paddingVertical: 20,
        paddingBottom: 36,
        backgroundColor: 'rgba(255,255,255,0.9)',
    },
    ctaBtn: {
        backgroundColor: Colors.primary,
        borderRadius: 14,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    ctaText: { fontSize: 16, fontWeight: '700', color: Colors.onPrimary, letterSpacing: 0.3 },
});

export default OnboardingScreen;
