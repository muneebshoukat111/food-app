import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    TextInput,
    Dimensions,
} from 'react-native';
import Colors from '../theme/colors';
import { NEARBY_PLACES, PRAYER_TIMES } from '../data/mockData';

const { width } = Dimensions.get('window');

const FILTER_CHIPS = [
    { id: 'food', label: 'Food', emoji: '🍽️', active: true },
    { id: 'mosque', label: 'Mosque', emoji: '🕌', active: false },
    { id: 'grocery', label: 'Grocery', emoji: '🛒', active: false },
    { id: 'cafe', label: 'Cafe', emoji: '☕', active: false },
];

// Fake map pins
const MAP_PINS = [
    { id: 'f1', emoji: '🍽️', color: Colors.primary, top: '30%', left: '35%', label: 'Restaurant' },
    { id: 'm1', emoji: '🕌', color: Colors.secondary, top: '52%', right: '25%', label: 'Mosque' },
    { id: 'g1', emoji: '🛒', color: Colors.tertiary, bottom: '30%', left: '52%', label: 'Grocery' },
];

const HomeScreen = ({ navigation }: any) => {
    const [activeFilter, setActiveFilter] = useState('food');

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="rgba(255,255,255,0.9)" />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerLabel}>CURRENT LOCATION</Text>
                    <View style={styles.headerLocationRow}>
                        <Text style={styles.locationPin}>📍</Text>
                        <Text style={styles.locationText}>London, UK</Text>
                    </View>
                </View>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.iconBtn}>
                        <Text style={styles.iconBtnEmoji}>🔔</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.avatar}>
                        <Text style={styles.avatarEmoji}>👤</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
                {/* Search */}
                <View style={styles.searchSection}>
                    <View style={styles.searchBar}>
                        <Text style={styles.searchIcon}>🔍</Text>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search Halal food, mosques..."
                            placeholderTextColor={Colors.outline}
                        />
                    </View>

                    {/* Ramadan banner */}
                    <TouchableOpacity
                        style={styles.ramadanBanner}
                        onPress={() => navigation.navigate('RamadanMode')}
                    >
                        <View style={styles.ramadanBannerLeft}>
                            <Text style={styles.ramadanEmoji}>🌙</Text>
                            <View>
                                <Text style={styles.ramadanTitle}>Ramadan Mode</Text>
                                <Text style={styles.ramadanSub}>Suhoor & Iftar timings active</Text>
                            </View>
                        </View>
                        <Text style={styles.ramadanArrow}>→</Text>
                    </TouchableOpacity>

                    {/* Prayer strip */}
                    <View style={styles.prayerStrip}>
                        <View style={styles.prayerStripLeft}>
                            <View style={styles.prayerStripIcon}>
                                <Text>⏰</Text>
                            </View>
                            <View>
                                <Text style={styles.prayerStripLabel}>Next Prayer</Text>
                                <Text style={styles.prayerStripValue}>
                                    {PRAYER_TIMES.nextPrayer} · {PRAYER_TIMES.nextPrayerTime}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.prayerBadge}>
                            <Text style={styles.prayerBadgeText}>IN 45 MIN</Text>
                        </View>
                    </View>

                    {/* Filter chips */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
                        {FILTER_CHIPS.map(chip => (
                            <TouchableOpacity
                                key={chip.id}
                                style={[styles.chip, chip.id === activeFilter && styles.chipActive]}
                                onPress={() => setActiveFilter(chip.id)}
                            >
                                <Text style={styles.chipEmoji}>{chip.emoji}</Text>
                                <Text style={[styles.chipText, chip.id === activeFilter && styles.chipTextActive]}>
                                    {chip.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Map simulation */}
                <View style={styles.mapWrapper}>
                    {/* Tileable pattern acting as map */}
                    <View style={styles.mapBg}>
                        {/* Grid lines */}
                        {[0.2, 0.4, 0.6, 0.8].map(pos => (
                            <View key={`h${pos}`} style={[styles.gridLine, { top: `${pos * 100}%` as any }]} />
                        ))}
                        {[0.25, 0.5, 0.75].map(pos => (
                            <View key={`v${pos}`} style={[styles.gridLineV, { left: `${pos * 100}%` as any }]} />
                        ))}

                        {/* Map pins */}
                        <View style={[styles.pin, { top: '28%', left: '33%' }]}>
                            <View style={[styles.pinBubble, { backgroundColor: Colors.primary }]}>
                                <Text style={styles.pinEmoji}>🍽️</Text>
                            </View>
                        </View>
                        <View style={[styles.pin, { top: '50%', right: '26%' }]}>
                            <View style={[styles.pinBubble, { backgroundColor: Colors.secondary }]}>
                                <Text style={styles.pinEmoji}>🕌</Text>
                            </View>
                        </View>
                        <View style={[styles.pin, { bottom: '28%', left: '50%' }]}>
                            <View style={[styles.pinBubble, { backgroundColor: Colors.tertiary }]}>
                                <Text style={styles.pinEmoji}>🛒</Text>
                            </View>
                        </View>

                        {/* User location */}
                        <View style={styles.userDot}>
                            <View style={styles.userPulse} />
                            <View style={styles.userCore} />
                        </View>
                    </View>

                    {/* Map controls */}
                    <View style={styles.mapControls}>
                        <TouchableOpacity style={styles.mapControlBtn}>
                            <Text style={styles.mapControlEmoji}>🎯</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.mapControlBtn}>
                            <Text style={styles.mapControlEmoji}>🗺️</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom sheet */}
                <View style={styles.bottomSheet}>
                    <View style={styles.sheetHandle} />
                    <View style={styles.sheetHeader}>
                        <View>
                            <Text style={styles.sheetTitle}>Nearby Discoveries</Text>
                            <Text style={styles.sheetSubtitle}>12 places found within 2km</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
                            <Text style={styles.viewListBtn}>View List</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsScroll}>
                        {NEARBY_PLACES.map(place => (
                            <TouchableOpacity
                                key={place.id}
                                style={styles.card}
                                onPress={() =>
                                    navigation.navigate(
                                        place.type === 'mosque' ? 'MosqueDetail' : 'RestaurantDetail',
                                        { place },
                                    )
                                }
                            >
                                <View style={[styles.cardImg, { backgroundColor: place.type === 'mosque' ? `${Colors.secondary}22` : `${Colors.primary}22` }]}>
                                    <Text style={styles.cardEmoji}>{place.emoji}</Text>
                                    {place.rating && (
                                        <View style={styles.cardRating}>
                                            <Text style={styles.cardRatingText}>⭐ {place.rating}</Text>
                                        </View>
                                    )}
                                    {place.type === 'mosque' && (
                                        <View style={[styles.cardBadge, { backgroundColor: Colors.secondary }]}>
                                            <Text style={styles.cardBadgeText}>Spiritual</Text>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.cardBody}>
                                    <View style={styles.cardTitleRow}>
                                        <Text style={styles.cardTitle} numberOfLines={1}>{place.name}</Text>
                                        {place.isVerified && <Text style={styles.verifiedBadge}>✓</Text>}
                                        {place.type === 'mosque' && <Text style={styles.favBadge}>♥</Text>}
                                    </View>
                                    <Text style={styles.cardSub}>{place.category} · {place.distance}</Text>
                                    <View style={styles.cardTags}>
                                        {place.status && (
                                            <View style={styles.openTag}>
                                                <Text style={styles.openTagText}>{place.status}</Text>
                                            </View>
                                        )}
                                        {place.nextJamat && (
                                            <View style={[styles.openTag, { backgroundColor: `${Colors.secondary}15` }]}>
                                                <Text style={[styles.openTagText, { color: Colors.secondary }]}>
                                                    Next Jam'at: {place.nextJamat}
                                                </Text>
                                            </View>
                                        )}
                                        {place.priceLevel && (
                                            <Text style={styles.priceLevel}>{place.priceLevel}</Text>
                                        )}
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.surfaceContainerLowest },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 14,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderBottomWidth: 0.5,
        borderBottomColor: `${Colors.outlineVariant}40`,
    },
    headerLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.outline,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    headerLocationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    locationPin: { fontSize: 16, marginRight: 4 },
    locationText: { fontSize: 18, fontWeight: '700', color: Colors.onSurface, letterSpacing: -0.3 },
    headerActions: { flexDirection: 'row', gap: 12, alignItems: 'center' },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Colors.surfaceContainerLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconBtnEmoji: { fontSize: 18 },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Colors.primaryFixed,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: Colors.primaryFixed,
    },
    avatarEmoji: { fontSize: 20 },
    scroll: { flex: 1 },
    searchSection: { paddingHorizontal: 20, paddingTop: 16 },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 54,
        shadowColor: Colors.onSurface,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 3,
        marginBottom: 12,
    },
    searchIcon: { fontSize: 18, marginRight: 10 },
    searchInput: { fontSize: 15, color: Colors.onSurface, flex: 1 },
    ramadanBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1B3A31',
        borderRadius: 14,
        padding: 14,
        marginBottom: 12,
    },
    ramadanBannerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    ramadanEmoji: { fontSize: 24 },
    ramadanTitle: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
    ramadanSub: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
    ramadanArrow: { fontSize: 18, color: '#FFFFFF', opacity: 0.6 },
    prayerStrip: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: `${Colors.primary}0A`,
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: `${Colors.primary}15`,
        marginBottom: 12,
    },
    prayerStripLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    prayerStripIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: `${Colors.primary}15`,
        alignItems: 'center',
        justifyContent: 'center',
    },
    prayerStripLabel: { fontSize: 11, color: Colors.outline, fontWeight: '500' },
    prayerStripValue: { fontSize: 14, fontWeight: '700', color: Colors.onSurface },
    prayerBadge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    prayerBadgeText: { fontSize: 10, fontWeight: '700', color: Colors.onPrimary },
    chips: { marginBottom: 8 },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 99,
        backgroundColor: Colors.surfaceContainerLowest,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}40`,
        marginRight: 10,
    },
    chipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
    },
    chipEmoji: { fontSize: 14 },
    chipText: { fontSize: 14, fontWeight: '600', color: Colors.onSurfaceVariant },
    chipTextActive: { color: Colors.onPrimary },
    mapWrapper: { height: 300, position: 'relative', marginTop: 8 },
    mapBg: {
        flex: 1,
        backgroundColor: '#E8F4F2',
        position: 'relative',
        overflow: 'hidden',
    },
    gridLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(0,105,76,0.06)',
    },
    gridLineV: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 1,
        backgroundColor: 'rgba(0,105,76,0.06)',
    },
    pin: { position: 'absolute', alignItems: 'center' },
    pinBubble: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    pinEmoji: { fontSize: 20 },
    userDot: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    userPulse: {
        position: 'absolute',
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: `${Colors.primary}30`,
    },
    userCore: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: Colors.primary,
        borderWidth: 3,
        borderColor: Colors.white,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 4,
    },
    mapControls: {
        position: 'absolute',
        right: 16,
        bottom: 16,
        gap: 10,
    },
    mapControlBtn: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: 8,
    },
    mapControlEmoji: { fontSize: 18 },
    bottomSheet: {
        backgroundColor: Colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -32,
        paddingTop: 16,
        shadowColor: Colors.onSurface,
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
        elevation: 12,
        minHeight: 260,
    },
    sheetHandle: {
        width: 48,
        height: 5,
        borderRadius: 3,
        backgroundColor: `${Colors.outlineVariant}50`,
        alignSelf: 'center',
        marginBottom: 20,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    sheetTitle: { fontSize: 20, fontWeight: '700', color: Colors.onSurface, letterSpacing: -0.3 },
    sheetSubtitle: { fontSize: 13, color: Colors.outline, marginTop: 2 },
    viewListBtn: { fontSize: 14, fontWeight: '700', color: Colors.primary },
    cardsScroll: { paddingLeft: 20, paddingBottom: 32 },
    card: {
        width: 260,
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 24,
        overflow: 'hidden',
        marginRight: 16,
        shadowColor: Colors.onSurface,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.07,
        shadowRadius: 16,
        elevation: 4,
        marginBottom: 24,
    },
    cardImg: {
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    cardEmoji: { fontSize: 48 },
    cardRating: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 99,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    cardRatingText: { fontSize: 10, fontWeight: '700', color: Colors.onSurface },
    cardBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        borderRadius: 99,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    cardBadgeText: { fontSize: 10, fontWeight: '700', color: Colors.white, textTransform: 'uppercase' },
    cardBody: { padding: 14 },
    cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
    cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.onSurface, flex: 1 },
    verifiedBadge: { fontSize: 16, color: Colors.primary },
    favBadge: { fontSize: 16, color: Colors.secondary },
    cardSub: { fontSize: 12, color: Colors.outline, marginBottom: 10 },
    cardTags: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    openTag: {
        backgroundColor: `${Colors.primary}15`,
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 4,
    },
    openTagText: {
        fontSize: 9,
        fontWeight: '700',
        color: Colors.primary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    priceLevel: { fontSize: 9, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase' },
});

export default HomeScreen;
