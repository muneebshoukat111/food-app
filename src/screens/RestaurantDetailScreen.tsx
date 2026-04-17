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
import { RESTAURANT_DETAILS } from '../data/mockData';

const RestaurantDetailScreen = ({ navigation, route }: any) => {
    const place = route?.params?.place;
    const detail = RESTAURANT_DETAILS;
    const [isFavorited, setIsFavorited] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero image */}
                <View style={styles.hero}>
                    <View style={styles.heroBackground}>
                        <Text style={styles.heroEmoji}>{place?.emoji || '🍖'}</Text>
                    </View>
                    {/* Gradient overlay */}
                    <View style={styles.heroGradient} />

                    {/* Top bar */}
                    <View style={styles.topBar}>
                        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                            <Text style={styles.backBtnText}>←</Text>
                        </TouchableOpacity>
                        <View style={styles.topBarRight}>
                            <TouchableOpacity
                                style={styles.iconBtn}
                                onPress={() => setIsFavorited(p => !p)}
                            >
                                <Text style={styles.iconBtnText}>{isFavorited ? '❤️' : '🤍'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Text style={styles.iconBtnText}>↗️</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Hero info */}
                    <View style={styles.heroInfo}>
                        <View style={styles.heroTags}>
                            {detail.cuisine.map(c => (
                                <View key={c} style={styles.heroTag}>
                                    <Text style={styles.heroTagText}>{c}</Text>
                                </View>
                            ))}
                        </View>
                        <Text style={styles.heroName}>{place?.name || detail.name}</Text>
                        <Text style={styles.heroTagline}>{detail.tagline}</Text>
                    </View>
                </View>

                {/* Quick info strip */}
                <View style={styles.quickStrip}>
                    <View style={styles.quickItem}>
                        <Text style={styles.quickEmoji}>⭐</Text>
                        <Text style={styles.quickValue}>{detail.rating}</Text>
                        <Text style={styles.quickLabel}>({detail.ratingCount})</Text>
                    </View>
                    <View style={styles.quickDivider} />
                    <View style={styles.quickItem}>
                        <Text style={styles.quickEmoji}>📍</Text>
                        <Text style={styles.quickValue}>{detail.distance}</Text>
                    </View>
                    <View style={styles.quickDivider} />
                    <View style={[styles.quickItem, styles.statusChip]}>
                        <View style={styles.statusDot} />
                        <Text style={styles.statusText}>{detail.status}</Text>
                        <Text style={styles.closeTime}>· {detail.closeTime}</Text>
                    </View>
                    <View style={styles.quickDivider} />
                    <View style={styles.quickItem}>
                        <Text style={styles.priceLevel}>{detail.priceLevel}</Text>
                    </View>
                </View>

                {/* Halal badge */}
                <View style={styles.halalBadge}>
                    <Text style={styles.halalBadgeEmoji}>☪</Text>
                    <View>
                        <Text style={styles.halalBadgeTitle}>Halal Certified</Text>
                        <Text style={styles.halalBadgeSub}>HMC & HFA verified · Certificate #HM-2024-4821</Text>
                    </View>
                    <Text style={styles.halalBadgeCheck}>✓</Text>
                </View>

                {/* Tabs */}
                <View style={styles.tabs}>
                    {['overview', 'menu', 'reviews'].map(tab => (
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

                {activeTab === 'overview' && (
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
                                <Text style={styles.infoEmoji}>🕐</Text>
                                <Text style={styles.infoText}>{detail.hours}</Text>
                            </View>
                        </View>
                    </View>
                )}

                {activeTab === 'menu' && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Popular Dishes</Text>
                        {detail.menu.map((item, i) => (
                            <View key={i} style={styles.menuItem}>
                                <View style={styles.menuItemLeft}>
                                    <Text style={styles.menuItemName}>{item.name}</Text>
                                    <Text style={styles.menuItemDesc}>{item.desc}</Text>
                                </View>
                                <Text style={styles.menuItemPrice}>{item.price}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {activeTab === 'reviews' && (
                    <View style={styles.section}>
                        <View style={styles.reviewSummary}>
                            <Text style={styles.reviewScore}>{detail.rating}</Text>
                            <Text style={styles.reviewStars}>⭐⭐⭐⭐⭐</Text>
                            <Text style={styles.reviewCount}>Based on {detail.ratingCount} reviews</Text>
                        </View>
                        {['Amazing halal food!', 'Best steak in London, fully halal 🙌', 'Great ambiance and service'].map((r, i) => (
                            <View key={i} style={styles.reviewCard}>
                                <View style={styles.reviewerRow}>
                                    <View style={styles.reviewerAvatar}>
                                        <Text style={styles.reviewerAvatarText}>{['A', 'M', 'F'][i]}</Text>
                                    </View>
                                    <View>
                                        <Text style={styles.reviewerName}>{['Ahmed K.', 'Mohammed R.', 'Fatima S.'][i]}</Text>
                                        <Text style={styles.reviewStarsSmall}>⭐⭐⭐⭐⭐</Text>
                                    </View>
                                </View>
                                <Text style={styles.reviewText}>{r}</Text>
                            </View>
                        ))}
                    </View>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* CTA bar */}
            <View style={styles.ctaBar}>
                <TouchableOpacity style={styles.dirBtn}>
                    <Text style={styles.dirBtnEmoji}>🗺️</Text>
                    <Text style={styles.dirBtnText}>Directions</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.bookBtn}>
                    <Text style={styles.bookBtnText}>Reserve a Table</Text>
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
        backgroundColor: `${Colors.primary}25`,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroEmoji: { fontSize: 80 },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 160,
        backgroundColor: 'rgba(0,0,0,0.5)',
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
    heroInfo: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    heroTags: { flexDirection: 'row', gap: 8, marginBottom: 8, flexWrap: 'wrap' },
    heroTag: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 99,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    heroTagText: { fontSize: 11, fontWeight: '600', color: Colors.white },
    heroName: { fontSize: 26, fontWeight: '800', color: Colors.white, letterSpacing: -0.5 },
    heroTagline: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
    quickStrip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: `${Colors.outlineVariant}20`,
    },
    quickItem: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
    quickEmoji: { fontSize: 14 },
    quickValue: { fontSize: 14, fontWeight: '700', color: Colors.onSurface },
    quickLabel: { fontSize: 12, color: Colors.outline },
    quickDivider: { width: 1, height: 20, backgroundColor: `${Colors.outlineVariant}40` },
    statusChip: { gap: 4, justifyContent: 'center' },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
    statusText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
    closeTime: { fontSize: 10, color: Colors.outline },
    priceLevel: { fontSize: 14, fontWeight: '700', color: Colors.outline },
    halalBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: `${Colors.primary}0D`,
        margin: 20,
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: `${Colors.primary}20`,
    },
    halalBadgeEmoji: { fontSize: 24 },
    halalBadgeTitle: { fontSize: 14, fontWeight: '700', color: Colors.primary },
    halalBadgeSub: { fontSize: 11, color: Colors.outline, marginTop: 2 },
    halalBadgeCheck: { marginLeft: 'auto' as any, fontSize: 20, color: Colors.primary },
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
    tabActive: { borderBottomColor: Colors.primary },
    tabText: { fontSize: 13, fontWeight: '600', color: Colors.outline },
    tabTextActive: { color: Colors.primary, fontWeight: '700' },
    section: { padding: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.onSurface, marginBottom: 14 },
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
        paddingVertical: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: `${Colors.outlineVariant}25`,
    },
    infoEmoji: { fontSize: 18, marginTop: 1 },
    infoText: { fontSize: 14, color: Colors.onSurfaceVariant, flex: 1, lineHeight: 20 },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    menuItemLeft: { flex: 1, marginRight: 12 },
    menuItemName: { fontSize: 15, fontWeight: '700', color: Colors.onSurface },
    menuItemDesc: { fontSize: 12, color: Colors.outline, marginTop: 4 },
    menuItemPrice: { fontSize: 16, fontWeight: '800', color: Colors.primary },
    reviewSummary: { alignItems: 'center', paddingVertical: 20 },
    reviewScore: { fontSize: 56, fontWeight: '900', color: Colors.onSurface, letterSpacing: -2 },
    reviewStars: { fontSize: 24, marginBottom: 8 },
    reviewCount: { fontSize: 14, color: Colors.outline },
    reviewCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    reviewerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
    reviewerAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.primaryFixed,
        alignItems: 'center',
        justifyContent: 'center',
    },
    reviewerAvatarText: { fontSize: 16, fontWeight: '700', color: Colors.primary },
    reviewerName: { fontSize: 14, fontWeight: '700', color: Colors.onSurface },
    reviewStarsSmall: { fontSize: 12 },
    reviewText: { fontSize: 14, color: Colors.onSurfaceVariant, lineHeight: 20 },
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
        borderColor: Colors.primary,
    },
    dirBtnEmoji: { fontSize: 16 },
    dirBtnText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
    bookBtn: {
        flex: 1,
        backgroundColor: Colors.primary,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    bookBtnText: { fontSize: 15, fontWeight: '700', color: Colors.onPrimary },
});

export default RestaurantDetailScreen;
