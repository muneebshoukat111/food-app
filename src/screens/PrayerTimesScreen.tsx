import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Animated,
} from 'react-native';
import Colors from '../theme/colors';
import { PRAYER_TIMES, WEEKLY_PRAYER_TIMES } from '../data/mockData';

const PRAYER_LIST = [
    { name: 'Fajr', time: PRAYER_TIMES.fajr, sub: `Imsak: ${PRAYER_TIMES.imsak}`, emoji: '🌅', active: false },
    { name: 'Sunrise', time: PRAYER_TIMES.sunrise, emoji: '☀️', active: false, isSunrise: true },
    { name: 'Dhuhr', time: PRAYER_TIMES.dhuhr, emoji: '🌤️', active: false },
    { name: 'Asr', time: PRAYER_TIMES.asr, emoji: '🌇', active: true },
    { name: 'Maghrib', time: PRAYER_TIMES.maghrib, emoji: '🌆', active: false },
    { name: 'Isha', time: PRAYER_TIMES.isha, emoji: '🌙', active: false },
];

const PrayerTimesScreen = () => {
    const compassRotation = useRef(new Animated.Value(0)).current;

    const rotateCompass = () => {
        Animated.spring(compassRotation, {
            toValue: 45,
            tension: 40,
            friction: 8,
            useNativeDriver: true,
        }).start();
    };

    const compassRotateStyle = {
        transform: [{ rotate: compassRotation.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] }) }],
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceContainerLowest} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.headerBrand}>HalalMap</Text>
                        <Text style={styles.headerPage}>Prayer Times</Text>
                    </View>
                    <View style={styles.locationChip}>
                        <Text style={styles.locationChipEmoji}>📍</Text>
                        <Text style={styles.locationChipText}>London, UK</Text>
                    </View>
                </View>

                <View style={styles.content}>
                    {/* Date */}
                    <View style={styles.dateRow}>
                        <View style={styles.dateLeft}>
                            <Text style={styles.locationLabel}>📍 London, UK</Text>
                            <Text style={styles.dateGreg}>Wednesday, 25 Oct 2023</Text>
                        </View>
                        <Text style={styles.dateHijri}>10 Rabi' al-Thani 1445 AH</Text>
                    </View>

                    {/* Hero countdown card */}
                    <View style={styles.heroCard}>
                        <View style={styles.heroCardLeft}>
                            <View style={styles.nextBadge}>
                                <Text style={styles.nextBadgeText}>NEXT PRAYER</Text>
                            </View>
                            <Text style={styles.prayerName}>{PRAYER_TIMES.nextPrayer}</Text>
                            <Text style={styles.prayerTime}>Begins at {PRAYER_TIMES.nextPrayerTime}</Text>
                            <View style={styles.countdownBox}>
                                <Text style={styles.countdownEmoji}>⏱</Text>
                                <View>
                                    <Text style={styles.countdownTime}>{PRAYER_TIMES.countdown}</Text>
                                    <Text style={styles.countdownLabel}>TIME REMAINING</Text>
                                </View>
                            </View>
                        </View>
                        {/* Progress ring (simplified) */}
                        <View style={styles.ringContainer}>
                            <View style={styles.ringOuter}>
                                <View style={styles.ringInner}>
                                    <Text style={styles.ringEmoji}>🔔</Text>
                                    <Text style={styles.ringLabel}>Adhan: ON</Text>
                                </View>
                            </View>
                        </View>
                        {/* Background mosque icon */}
                        <Text style={styles.bgMosqueIcon}>🕌</Text>
                    </View>

                    {/* Qibla compass card */}
                    <TouchableOpacity style={styles.qiblaCard} onPress={rotateCompass}>
                        <Text style={styles.qiblaTitle}>🧭  Qibla Compass</Text>
                        <View style={styles.compassOuter}>
                            <Animated.View style={[styles.compassNeedle, compassRotateStyle]}>
                                <View style={styles.needleTop}>
                                    <Text style={styles.needleEmoji}>📍</Text>
                                </View>
                                <View style={styles.needleBar} />
                            </Animated.View>
                            <View style={styles.compassCenter}>
                                <Text style={styles.compassCenterEmoji}>🕌</Text>
                            </View>
                        </View>
                        <Text style={styles.qiblaDirection}>Direction: 118.4° SE</Text>
                        <Text style={styles.qiblaSub}>Tap to align device to Makkah</Text>
                    </TouchableOpacity>

                    {/* Today's prayer times */}
                    <Text style={styles.sectionTitle}>⏰  Today's Times</Text>
                    {PRAYER_LIST.map(prayer => (
                        <View
                            key={prayer.name}
                            style={[
                                styles.prayerRow,
                                prayer.active && styles.prayerRowActive,
                                prayer.isSunrise && styles.prayerRowSunrise,
                            ]}
                        >
                            <View style={[styles.prayerIcon, prayer.active && styles.prayerIconActive]}>
                                <Text style={styles.prayerEmoji}>{prayer.emoji}</Text>
                            </View>
                            <View style={styles.prayerInfo}>
                                <Text style={[styles.prayerName2, prayer.active && styles.prayerName2Active]}>
                                    {prayer.name}
                                </Text>
                                {prayer.active && <Text style={styles.activeLabel}>Active Now</Text>}
                            </View>
                            <View style={styles.prayerTimeRight}>
                                <Text style={[styles.prayerTimeText, prayer.active && styles.prayerTimeActive]}>
                                    {prayer.time}
                                </Text>
                                {prayer.sub && <Text style={styles.prayerSub}>{prayer.sub}</Text>}
                            </View>
                        </View>
                    ))}

                    {/* Weekly table */}
                    <View style={styles.weeklyCard}>
                        <View style={styles.weeklyHeader}>
                            <Text style={styles.weeklyTitle}>📅  Weekly Quick View</Text>
                            <TouchableOpacity>
                                <Text style={styles.weeklyBtn}>Monthly</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            <View>
                                {/* Header row */}
                                <View style={styles.tableRow}>
                                    {['Day', 'Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map(h => (
                                        <Text key={h} style={[styles.tableCell, styles.tableHeader]}>{h}</Text>
                                    ))}
                                </View>
                                {WEEKLY_PRAYER_TIMES.map((row, i) => (
                                    <View key={row.day} style={[styles.tableRow, i % 2 === 0 && styles.tableRowAlt]}>
                                        <Text style={[styles.tableCell, styles.tableDayCell]}>{row.day}</Text>
                                        <Text style={styles.tableCell}>{row.fajr}</Text>
                                        <Text style={styles.tableCell}>{row.dhuhr}</Text>
                                        <Text style={styles.tableCell}>{row.asr}</Text>
                                        <Text style={styles.tableCell}>{row.maghrib}</Text>
                                        <Text style={styles.tableCell}>{row.isha}</Text>
                                    </View>
                                ))}
                            </View>
                        </ScrollView>
                    </View>

                    {/* Sunnah reminder */}
                    <View style={styles.sunnahCard}>
                        <Text style={styles.sunnahEmoji}>📖</Text>
                        <View style={styles.sunnahBody}>
                            <Text style={styles.sunnahTitle}>Sunnah Reminder</Text>
                            <Text style={styles.sunnahText}>Don't forget to read Surah Al-Kahf this coming Friday.</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.background },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderBottomWidth: 0.5,
        borderBottomColor: `${Colors.outlineVariant}40`,
    },
    headerBrand: { fontSize: 20, fontWeight: '800', color: Colors.green, letterSpacing: -0.3 },
    headerPage: { fontSize: 10, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase', letterSpacing: 1.5 },
    locationChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: Colors.surfaceContainer,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 99,
    },
    locationChipEmoji: { fontSize: 14 },
    locationChipText: { fontSize: 12, fontWeight: '600', color: Colors.onSurface },
    content: { padding: 20 },
    dateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
        flexWrap: 'wrap',
        gap: 8,
    },
    dateLeft: {},
    locationLabel: { fontSize: 14, fontWeight: '600', color: Colors.primary },
    dateGreg: { fontSize: 13, color: Colors.outline, marginTop: 2 },
    dateHijri: { fontSize: 13, fontWeight: '700', color: Colors.tertiary },
    heroCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
        marginBottom: 16,
        position: 'relative',
        overflow: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    heroCardLeft: { flex: 1 },
    nextBadge: {
        alignSelf: 'flex-start',
        backgroundColor: `${Colors.primary}18`,
        borderRadius: 99,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginBottom: 12,
    },
    nextBadgeText: { fontSize: 10, fontWeight: '700', color: Colors.primary, letterSpacing: 1 },
    prayerName: { fontSize: 40, fontWeight: '800', color: Colors.onSurface, letterSpacing: -1, marginBottom: 4 },
    prayerTime: { fontSize: 15, color: Colors.outline, fontWeight: '500', marginBottom: 20 },
    countdownBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: Colors.surface,
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}15`,
        alignSelf: 'flex-start',
    },
    countdownEmoji: { fontSize: 18 },
    countdownTime: { fontSize: 22, fontWeight: '700', color: Colors.onSurface, fontVariant: ['tabular-nums'] },
    countdownLabel: { fontSize: 9, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase', letterSpacing: 1 },
    ringContainer: { marginLeft: 12 },
    ringOuter: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: `${Colors.primary}18`,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: `${Colors.primary}25`,
    },
    ringInner: { alignItems: 'center' },
    ringEmoji: { fontSize: 22, marginBottom: 4 },
    ringLabel: { fontSize: 8, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase', textAlign: 'center' },
    bgMosqueIcon: {
        position: 'absolute',
        fontSize: 120,
        opacity: 0.04,
        bottom: -20,
        right: -10,
    },
    qiblaCard: {
        backgroundColor: Colors.secondaryContainer,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
    },
    qiblaTitle: { fontSize: 18, fontWeight: '700', color: Colors.onPrimary, marginBottom: 20 },
    compassOuter: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: 'rgba(255,255,255,0.08)',
        marginBottom: 16,
    },
    compassNeedle: { alignItems: 'center', position: 'absolute' },
    needleTop: { marginBottom: 2 },
    needleEmoji: { fontSize: 20, color: Colors.white },
    needleBar: {
        width: 4,
        height: 40,
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 2,
    },
    compassCenter: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    compassCenterEmoji: { fontSize: 18 },
    qiblaDirection: { fontSize: 14, fontWeight: '600', color: Colors.onPrimary, opacity: 0.9 },
    qiblaSub: { fontSize: 12, color: Colors.onPrimary, opacity: 0.7, marginTop: 4 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.onSurface, marginBottom: 12, marginTop: 4 },
    prayerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}15`,
    },
    prayerRowActive: {
        backgroundColor: `${Colors.primary}12`,
        borderColor: Colors.primary,
        borderWidth: 2,
    },
    prayerRowSunrise: {
        opacity: 0.7,
        backgroundColor: Colors.surfaceContainerLow,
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
    prayerIconActive: {
        backgroundColor: Colors.primary,
    },
    prayerEmoji: { fontSize: 18 },
    prayerInfo: { flex: 1 },
    prayerName2: { fontSize: 16, fontWeight: '700', color: Colors.onSurface },
    prayerName2Active: { color: Colors.primary },
    activeLabel: { fontSize: 10, fontWeight: '700', color: `${Colors.primary}BB`, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
    prayerTimeRight: { alignItems: 'flex-end' },
    prayerTimeText: { fontSize: 18, fontWeight: '700', color: Colors.onSurface },
    prayerTimeActive: { color: Colors.primary, fontSize: 22, fontWeight: '900' },
    prayerSub: { fontSize: 10, color: Colors.outline, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
    weeklyCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 24,
        padding: 20,
        marginTop: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    weeklyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    weeklyTitle: { fontSize: 16, fontWeight: '700', color: Colors.onSurface },
    weeklyBtn: { fontSize: 13, fontWeight: '700', color: Colors.primary },
    tableRow: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: `${Colors.outlineVariant}15` },
    tableRowAlt: { backgroundColor: `${Colors.surface}80` },
    tableCell: { width: 70, fontSize: 12, fontWeight: '500', color: Colors.outline, paddingVertical: 12, textAlign: 'center' },
    tableHeader: { fontSize: 10, fontWeight: '700', color: Colors.outline, textTransform: 'uppercase', letterSpacing: 0.5 },
    tableDayCell: { color: Colors.onSurface, fontWeight: '700', width: 90 },
    sunnahCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: Colors.surfaceContainerLow,
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
    },
    sunnahEmoji: { fontSize: 40 },
    sunnahBody: { flex: 1 },
    sunnahTitle: { fontSize: 14, fontWeight: '700', color: Colors.onSurface },
    sunnahText: { fontSize: 13, color: Colors.outline, marginTop: 4, lineHeight: 18 },
});

export default PrayerTimesScreen;
