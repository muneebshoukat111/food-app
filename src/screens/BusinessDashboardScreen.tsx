import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Dimensions,
} from 'react-native';
import Colors from '../theme/colors';

const { width } = Dimensions.get('window');

const BusinessDashboardScreen = ({ navigation }: any) => {
    const METRICS = [
        { label: 'Profile Views', value: '1,284', change: '+12%', emoji: '👁️' },
        { label: 'Directions', value: '432', change: '+5%', emoji: '📍' },
        { label: 'Avg Rating', value: '4.8', change: '/ 5.0', emoji: '⭐' },
        { label: 'Reviews', value: '156', change: '+3', emoji: '💬' },
    ];

    const ACTIONS = [
        { label: 'Post a Deal', emoji: '📢' },
        { label: 'Reply to Reviews', emoji: '💬' },
        { label: 'Update Menu', emoji: '📝' },
        { label: 'Manage Photos', emoji: '🖼️' },
    ];

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surface} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Text style={styles.menuIcon}>☰</Text>
                        </TouchableOpacity>
                        <Text style={styles.brandName}>HalalMap</Text>
                    </View>
                    <View style={styles.headerRight}>
                        <Text style={styles.notifIcon}>🔔</Text>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarEmoji}>👤</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.content}>
                    {/* Welcome */}
                    <View style={styles.welcomeSection}>
                        <Text style={styles.welcomeSub}>Assalamu Alaikum,</Text>
                        <Text style={styles.businessName}>The Gourmet Grill</Text>
                    </View>

                    {/* Metrics Grid */}
                    <View style={styles.metricsGrid}>
                        {METRICS.map((item, i) => (
                            <View key={i} style={styles.metricCard}>
                                <View style={styles.metricHeader}>
                                    <Text style={styles.metricEmoji}>{item.emoji}</Text>
                                    <Text style={styles.metricLabel}>{item.label.toUpperCase()}</Text>
                                </View>
                                <View style={styles.metricValueRow}>
                                    <Text style={styles.metricValue}>{item.value}</Text>
                                    <Text style={[styles.metricChange, item.change.includes('+') && { color: Colors.primary }]}>
                                        {item.change}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Insights Chart Mock */}
                    <View style={styles.insightsCard}>
                        <View style={styles.insightsHeader}>
                            <Text style={styles.insightsTitle}>Profile Insights</Text>
                            <View style={styles.dropdown}>
                                <Text style={styles.dropdownText}>Last 7 Days ▾</Text>
                            </View>
                        </View>
                        <View style={styles.chartArea}>
                            {[40, 65, 55, 85, 70, 95, 80].map((h, i) => (
                                <View key={i} style={styles.chartCol}>
                                    <View style={[styles.chartBar, { height: `${h}%` as any }, i === 6 && styles.chartBarActive]} />
                                    <Text style={styles.chartDay}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Certification Card */}
                    <View style={styles.certCard}>
                        <View style={styles.certContent}>
                            <View style={styles.certHeader}>
                                <Text style={styles.certIcon}>🛡️</Text>
                                <Text style={styles.certLabel}>CERTIFICATION STATUS</Text>
                            </View>
                            <Text style={styles.certTitle}>HMC Certified</Text>
                            <Text style={styles.certStatus}>Status: <Text style={{ fontWeight: '800' }}>ACTIVE</Text></Text>
                            <TouchableOpacity style={styles.certBtn}>
                                <Text style={styles.certBtnText}>View Certificate</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.certBgIcon}>🛡️</Text>
                    </View>

                    {/* Quick Actions */}
                    <View style={styles.actionsGrid}>
                        {ACTIONS.map((action, i) => (
                            <TouchableOpacity key={i} style={styles.actionBtn}>
                                <Text style={styles.actionEmoji}>{action.emoji}</Text>
                                <Text style={styles.actionLabel}>{action.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Premium Promo */}
                    <View style={styles.promoCard}>
                        <View style={styles.promoBadge}>
                            <Text style={styles.promoBadgeText}>PREMIUM OPPORTUNITY</Text>
                        </View>
                        <Text style={styles.promoTitle}>Reach 3x more local diners this Ramadan</Text>
                        <Text style={styles.promoSub}>Get priority placement in search results and detailed customer demographic insights.</Text>
                        <TouchableOpacity style={styles.promoBtn}>
                            <Text style={styles.promoBtnText}>Upgrade to Premium</Text>
                        </TouchableOpacity>
                        <Text style={styles.promoBgIcon}>🌙</Text>
                    </View>
                </View>
                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.surface },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
        backgroundColor: 'rgba(255,255,255,0.8)',
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    menuIcon: { fontSize: 24, color: Colors.green },
    brandName: { fontSize: 22, fontWeight: '800', color: Colors.green, letterSpacing: -0.5 },
    headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    notifIcon: { fontSize: 20 },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: `${Colors.primary}33`,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    avatarEmoji: { fontSize: 20 },
    content: { padding: 20 },
    welcomeSection: { marginBottom: 24 },
    welcomeSub: { fontSize: 14, fontWeight: '500', color: Colors.onSurfaceVariant },
    businessName: { fontSize: 24, fontWeight: '800', color: Colors.onSurface, marginTop: 4 },
    metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
    metricCard: {
        width: (width - 52) / 2,
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    metricHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
    metricEmoji: { fontSize: 12 },
    metricLabel: { fontSize: 9, fontWeight: '700', color: Colors.outline, letterSpacing: 1 },
    metricValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
    metricValue: { fontSize: 20, fontWeight: '800', color: Colors.onSurface },
    metricChange: { fontSize: 11, fontWeight: '700', color: Colors.outline },
    insightsCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 20,
        padding: 20,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    insightsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    insightsTitle: { fontSize: 16, fontWeight: '700', color: Colors.onSurface },
    dropdown: { backgroundColor: Colors.surfaceContainer, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
    dropdownText: { fontSize: 11, fontWeight: '700', color: Colors.onSurfaceVariant },
    chartArea: { height: 160, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingHorizontal: 4 },
    chartCol: { flex: 1, alignItems: 'center' },
    chartBar: { width: 12, backgroundColor: '#E0F2EE', borderRadius: 6 },
    chartBarActive: { backgroundColor: Colors.primaryContainer },
    chartDay: { fontSize: 10, fontWeight: '700', color: Colors.outline, marginTop: 8 },
    certCard: {
        backgroundColor: Colors.green,
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    certContent: { position: 'relative', zIndex: 1 },
    certHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
    certIcon: { fontSize: 16, color: '#FFFFFF' },
    certLabel: { fontSize: 10, fontWeight: '700', color: '#FFFFFF', letterSpacing: 1 },
    certTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
    certStatus: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
    certBtn: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
        alignSelf: 'flex-start',
        marginTop: 16,
    },
    certBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    certBgIcon: { position: 'absolute', right: -20, top: -20, fontSize: 120, color: '#FFFFFF', opacity: 0.1 },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
    actionBtn: {
        width: (width - 52) / 2,
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    actionEmoji: { fontSize: 28, marginBottom: 10 },
    actionLabel: { fontSize: 12, fontWeight: '700', color: Colors.onSurface, textAlign: 'center' },
    promoCard: {
        backgroundColor: '#0F172A',
        borderRadius: 24,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    promoBadge: {
        backgroundColor: 'rgba(245,158,11,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 99,
        borderWidth: 1,
        borderColor: 'rgba(245,158,11,0.3)',
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    promoBadgeText: { fontSize: 9, fontWeight: '700', color: '#F59E0B', letterSpacing: 1 },
    promoTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF', lineHeight: 28 },
    promoSub: { fontSize: 13, color: '#94A3B8', marginTop: 8, lineHeight: 20 },
    promoBtn: {
        backgroundColor: Colors.green,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    promoBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    promoBgIcon: { position: 'absolute', right: -20, bottom: -20, fontSize: 140, color: '#FFFFFF', opacity: 0.05 },
});

export default BusinessDashboardScreen;
