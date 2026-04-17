import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Colors from '../theme/colors';
import { MOSQUE_DETAILS, PRAYER_TIMES } from '../data/mockData';

const PRAYER_LIST = [
    { name: 'Fajr', time: PRAYER_TIMES.fajr, emoji: '🌅' },
    { name: 'Dhuhr', time: PRAYER_TIMES.dhuhr, emoji: '🌤️' },
    { name: 'Asr', time: PRAYER_TIMES.asr, emoji: '🌇', active: true },
    { name: 'Maghrib', time: PRAYER_TIMES.maghrib, emoji: '🌆' },
    { name: 'Isha', time: PRAYER_TIMES.isha, emoji: '🌙' },
];

const MosqueDetailScreen = ({ navigation, route }: any) => {
    const place = route?.params?.place;
    const detail = MOSQUE_DETAILS;
    const [isFavorited, setIsFavorited] = useState(false);
    const [activeTab, setActiveTab] = useState('prayers');

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.secondary} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero */}
                <View style={styles.hero}>
                    <View style={styles.heroBackground}>
                        <Text style={styles.heroEmoji}>{place?.emoji || '🕌'}</Text>
                    </View>
                    <View style={styles.heroGradient} />
                    <View style={styles.topBar}>
                        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                            <Text style={styles.backBtnText}>←</Text>
                        </TouchableOpacity>
                        <View style={styles.topBarRight}>
                            <TouchableOpacity style={styles.iconBtn} onPress={() => setIsFavorited(p => !p)}>
                                <Text style={styles.iconBtnText}>{isFavorited ? '❤️' : '🤍'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Text style={styles.iconBtnText}>↗️</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.heroInfo}>
                        <View style={styles.spiritualBadge}>
                            <Text style={styles.spiritualBadgeText}>Spiritual</Text>
                        </View>
                        <Text style={styles.heroName}>{place?.name || detail.name}</Text>
                        <Text style={styles.heroSub}>{detail.subtitle}</Text>
                        <View style={styles.heroStats}>
                            <Text style={styles.heroStat}>⭐ {detail.rating} ({detail.ratingCount.toLocaleString()})</Text>
                            <Text style={styles.heroStatDot}>·</Text>
                            <Text style={styles.heroStat}>Capacity {detail.capacity}</Text>
                        </View>
                    </View>
                </View>

                {/* Next jamat banner */}
                <View style={styles.jamatBanner}>
                    <View style={styles.jamatLeft}>
                        <Text style={styles.jamatEmoji}>📢</Text>
                        <View>
                            <Text style={styles.jamatLabel}>NEXT JAM'AT</Text>
                            <Text style={styles.jamatTime}>{detail.nextJamat} · Asr</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.jamatBtn}>
                        <Text style={styles.jamatBtnText}>Set Reminder</Text>
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabs}>
                    {['prayers', 'facilities', 'info'].map(tab => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, activeTab === tab && styles.tabActive]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {activeTab === 'prayers' && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Today's Prayer Times</Text>
                        {PRAYER_LIST.map(p => (
                            <View
                                key={p.name}
                                style={[styles.prayerRow, p.active && styles.prayerRowActive]}
                            >
                                <View style={[styles.prayerIcon, p.active && styles.prayerIconActive]}>
                                    <Text style={styles.prayerEmoji}>{p.emoji}</Text>
                                </View>
                                <View style={styles.prayerInfo}>
                                    <Text style={[styles.prayerName, p.active && styles.prayerNameActive]}>{p.name}</Text>
                                    {p.active && <Text style={styles.activeLabel}>Active Now</Text>}
                                </View>
                                <Text style={[styles.prayerTime, p.active && styles.prayerTimeActive]}>{p.time}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {activeTab === 'facilities' && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Facilities</Text>
                        <View style={styles.facilityGrid}>
                            {detail.facilities.map(f => (
                                <View key={f} style={styles.facilityChip}>
                                    <Text style={styles.facilityCheck}>✓</Text>
                                    <Text style={styles.facilityText}>{f}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={styles.imamCard}>
                            <View style={styles.imamAvatar}>
                                <Text style={styles.imamAvatarEmoji}>👨‍💼</Text>
                            </View>
                            <View>
                                <Text style={styles.imamLabel}>Imam</Text>
                                <Text style={styles.imamName}>{detail.imam}</Text>
                            </View>
                        </View>
                    </View>
                )}

                {activeTab === 'info' && (
                    <View style={styles.section}>
                        <View style={styles.infoCard}>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoEmoji}>📍</Text>
                                <Text style={styles.infoText}>{detail.address}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoEmoji}>📞</Text>
                                <Text style={styles.infoText}>{detail.phone}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoEmoji}>👥</Text>
                                <Text style={styles.infoText}>Capacity: {detail.capacity} worshippers</Text>
                            </View>
                        </View>
                    </View>
                )}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* CTA */}
            <View style={styles.ctaBar}>
                <TouchableOpacity style={styles.dirBtn}>
                    <Text style={styles.dirBtnEmoji}>🗺️</Text>
                    <Text style={styles.dirBtnText}>Directions</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareBtn}>
                    <Text style={styles.shareBtnText}>Share Mosque</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.background },
    hero: { height: 280, position: 'relative' },
    heroBackground: {
        flex: 1,
        backgroundColor: `${Colors.secondary}30`,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroEmoji: { fontSize: 80 },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 180,
        backgroundColor: 'rgba(40,0,80,0.55)',
    },
    topBar: {
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backBtnText: { fontSize: 22, color: Colors.white },
    topBarRight: { flexDirection: 'row', gap: 10 },
    iconBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconBtnText: { fontSize: 18 },
    heroInfo: { position: 'absolute', bottom: 20, left: 20, right: 20 },
    spiritualBadge: {
        alignSelf: 'flex-start',
        backgroundColor: Colors.secondary,
        borderRadius: 99,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginBottom: 8,
    },
    spiritualBadgeText: { fontSize: 10, fontWeight: '700', color: Colors.white, textTransform: 'uppercase' },
    heroName: { fontSize: 24, fontWeight: '800', color: Colors.white, letterSpacing: -0.5 },
    heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
    heroStats: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
    heroStat: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.85)' },
    heroStatDot: { fontSize: 13, color: 'rgba(255,255,255,0.5)' },
    jamatBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: `${Colors.secondary}12`,
        margin: 20,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: `${Colors.secondary}25`,
    },
    jamatLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    jamatEmoji: { fontSize: 22 },
    jamatLabel: { fontSize: 10, fontWeight: '700', color: Colors.secondary, letterSpacing: 1, textTransform: 'uppercase' },
    jamatTime: { fontSize: 16, fontWeight: '700', color: Colors.onSurface, marginTop: 2 },
    jamatBtn: {
        backgroundColor: Colors.secondary,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 99,
    },
    jamatBtnText: { fontSize: 12, fontWeight: '700', color: Colors.white },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: `${Colors.outlineVariant}25`,
    },
    tab: {
        flex: 1,
        paddingVertical: 14,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: { borderBottomColor: Colors.secondary },
    tabText: { fontSize: 13, fontWeight: '600', color: Colors.outline },
    tabTextActive: { color: Colors.secondary, fontWeight: '700' },
    section: { padding: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.onSurface, marginBottom: 14 },
    prayerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}15`,
    },
    prayerRowActive: {
        backgroundColor: `${Colors.secondary}10`,
        borderColor: Colors.secondary,
        borderWidth: 2,
    },
    prayerIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Colors.surfaceContainer,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    prayerIconActive: { backgroundColor: Colors.secondary },
    prayerEmoji: { fontSize: 18 },
    prayerInfo: { flex: 1 },
    prayerName: { fontSize: 15, fontWeight: '700', color: Colors.onSurface },
    prayerNameActive: { color: Colors.secondary },
    activeLabel: { fontSize: 10, fontWeight: '700', color: `${Colors.secondary}BB`, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
    prayerTime: { fontSize: 16, fontWeight: '700', color: Colors.onSurface },
    prayerTimeActive: { color: Colors.secondary, fontSize: 20, fontWeight: '900' },
    facilityGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
    facilityChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: Colors.surfaceContainer,
        borderRadius: 99,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    facilityCheck: { fontSize: 12, color: Colors.secondary, fontWeight: '700' },
    facilityText: { fontSize: 13, fontWeight: '600', color: Colors.onSurface },
    imamCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    imamAvatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: `${Colors.secondary}15`,
        alignItems: 'center',
        justifyContent: 'center',
    },
    imamAvatarEmoji: { fontSize: 26 },
    imamLabel: { fontSize: 10, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase', letterSpacing: 1 },
    imamName: { fontSize: 16, fontWeight: '700', color: Colors.onSurface, marginTop: 2 },
    infoCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: `${Colors.outlineVariant}25`,
    },
    infoEmoji: { fontSize: 18, marginTop: 1 },
    infoText: { fontSize: 14, color: Colors.onSurfaceVariant, flex: 1 },
    ctaBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        gap: 12,
        padding: 20,
        paddingBottom: 34,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderTopWidth: 0.5,
        borderTopColor: `${Colors.outlineVariant}30`,
    },
    dirBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: Colors.secondary,
    },
    dirBtnEmoji: { fontSize: 16 },
    dirBtnText: { fontSize: 14, fontWeight: '700', color: Colors.secondary },
    shareBtn: {
        flex: 1,
        backgroundColor: Colors.secondary,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.secondary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    shareBtnText: { fontSize: 15, fontWeight: '700', color: Colors.white },
});

export default MosqueDetailScreen;
