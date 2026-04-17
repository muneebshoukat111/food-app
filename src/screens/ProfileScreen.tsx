import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Switch,
} from 'react-native';
import Colors from '../theme/colors';

const STATS = [
    { label: 'Reviews', value: '12', emoji: '⭐' },
    { label: 'Saved', value: '48', emoji: '❤️' },
    { label: 'Scans', value: '93', emoji: '📷' },
];

const SETTINGS_SECTIONS = [
    {
        title: 'Preferences',
        items: [
            { emoji: '📍', label: 'Location Services', type: 'toggle', value: true },
            { emoji: '🔔', label: 'Prayer Notifications', type: 'toggle', value: true },
            { emoji: '🌙', label: 'Ramadan Mode', type: 'toggle', value: false },
            { emoji: '🌍', label: 'Country / Region', type: 'nav', value: 'United Kingdom' },
            { emoji: '🗣️', label: 'Language', type: 'nav', value: 'English' },
        ],
    },
    {
        title: 'Account',
        items: [
            { emoji: '📊', label: 'Business Dashboard', type: 'nav', value: 'Manage' },
            { emoji: '✏️', label: 'Edit Profile', type: 'nav', value: '' },
            { emoji: '🔒', label: 'Privacy Settings', type: 'nav', value: '' },
            { emoji: '🛡️', label: 'Halal Verification', type: 'nav', value: 'Certified' },
            { emoji: '📦', label: 'My Reviews', type: 'nav', value: '12 reviews' },
        ],
    },
    {
        title: 'Support',
        items: [
            { emoji: '❓', label: 'Help & FAQ', type: 'nav', value: '' },
            { emoji: '📬', label: 'Contact Us', type: 'nav', value: '' },
            { emoji: '⭐', label: 'Rate the App', type: 'nav', value: '' },
        ],
    },
];

const ProfileScreen = ({ navigation }: any) => {
    const [toggles, setToggles] = useState<Record<string, boolean>>({
        'Location Services': true,
        'Prayer Notifications': true,
        'Ramadan Mode': false,
    });

    const flip = (label: string) => {
        if (label === 'Ramadan Mode') {
            navigation.navigate('RamadanMode');
        }
        setToggles(p => ({ ...p, [label]: !p[label] }));
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceContainerLowest} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Profile header */}
                <View style={styles.profileHero}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarEmoji}>👤</Text>
                        </View>
                        <TouchableOpacity style={styles.editAvatarBtn}>
                            <Text style={styles.editAvatarBtnText}>✏️</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.profileName}>Ahmed Al-Rashid</Text>
                    <Text style={styles.profileEmail}>ahmed.rashid@email.com</Text>
                    <View style={styles.profileBadge}>
                        <Text style={styles.profileBadgeText}>☪ Verified Muslim User</Text>
                    </View>
                </View>

                {/* Stats row */}
                <View style={styles.statsRow}>
                    {STATS.map((stat, i) => (
                        <React.Fragment key={stat.label}>
                            <View style={styles.statItem}>
                                <Text style={styles.statEmoji}>{stat.emoji}</Text>
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statLabel}>{stat.label}</Text>
                            </View>
                            {i < STATS.length - 1 && <View style={styles.statDivider} />}
                        </React.Fragment>
                    ))}
                </View>

                {/* Settings sections */}
                {SETTINGS_SECTIONS.map(section => (
                    <View key={section.title} style={styles.settingsSection}>
                        <Text style={styles.sectionTitle}>{section.title.toUpperCase()}</Text>
                        <View style={styles.settingsCard}>
                            {section.items.map((item, i) => (
                                <TouchableOpacity
                                    key={item.label}
                                    style={[styles.settingsRow, i < section.items.length - 1 && styles.settingsRowBorder]}
                                    onPress={() => {
                                        if (item.label === 'Business Dashboard') {
                                            navigation.navigate('BusinessDashboard');
                                        }
                                    }}
                                >
                                    <View style={styles.settingsLeft}>
                                        <View style={styles.settingsIconBox}>
                                            <Text style={styles.settingsEmoji}>{item.emoji}</Text>
                                        </View>
                                        <Text style={styles.settingsLabel}>{item.label}</Text>
                                    </View>
                                    {item.type === 'toggle' ? (
                                        <Switch
                                            value={toggles[item.label] ?? item.value}
                                            onValueChange={() => flip(item.label)}
                                            trackColor={{ false: Colors.surfaceContainerHigh, true: `${Colors.primary}70` }}
                                            thumbColor={toggles[item.label] ? Colors.primary : Colors.outline}
                                        />
                                    ) : (
                                        <View style={styles.settingsRight}>
                                            {item.value ? (
                                                <Text style={styles.settingsValue}>{item.value}</Text>
                                            ) : null}
                                            <Text style={styles.settingsChevron}>›</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                {/* Sign out */}
                <TouchableOpacity style={styles.signOutBtn}>
                    <Text style={styles.signOutEmoji}>🚪</Text>
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>HalalMap v1.0.0 · Built with ☪</Text>
                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.background },
    profileHero: {
        alignItems: 'center',
        paddingVertical: 32,
        paddingHorizontal: 24,
        backgroundColor: Colors.surfaceContainerLowest,
        borderBottomWidth: 1,
        borderBottomColor: `${Colors.outlineVariant}20`,
    },
    avatarWrapper: { position: 'relative', marginBottom: 16 },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: Colors.primaryFixed,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: Colors.primary,
    },
    avatarEmoji: { fontSize: 44 },
    editAvatarBtn: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    editAvatarBtnText: { fontSize: 12 },
    profileName: { fontSize: 22, fontWeight: '800', color: Colors.onSurface, letterSpacing: -0.3 },
    profileEmail: { fontSize: 14, color: Colors.outline, marginTop: 4 },
    profileBadge: {
        marginTop: 12,
        backgroundColor: `${Colors.primary}12`,
        borderRadius: 99,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderWidth: 1,
        borderColor: `${Colors.primary}25`,
    },
    profileBadgeText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: Colors.surfaceContainerLowest,
        paddingVertical: 20,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: `${Colors.outlineVariant}20`,
    },
    statItem: { flex: 1, alignItems: 'center' },
    statEmoji: { fontSize: 22, marginBottom: 4 },
    statValue: { fontSize: 22, fontWeight: '800', color: Colors.onSurface },
    statLabel: { fontSize: 11, color: Colors.outline, fontWeight: '600', marginTop: 2 },
    statDivider: { width: 1, backgroundColor: `${Colors.outlineVariant}30` },
    settingsSection: { paddingHorizontal: 20, paddingTop: 24 },
    sectionTitle: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.outline,
        letterSpacing: 1.5,
        marginBottom: 8,
        paddingHorizontal: 4,
    },
    settingsCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    settingsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    settingsRowBorder: {
        borderBottomWidth: 0.5,
        borderBottomColor: `${Colors.outlineVariant}25`,
    },
    settingsLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    settingsIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: Colors.surfaceContainerLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingsEmoji: { fontSize: 18 },
    settingsLabel: { fontSize: 15, fontWeight: '500', color: Colors.onSurface },
    settingsRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    settingsValue: { fontSize: 13, color: Colors.outline },
    settingsChevron: { fontSize: 20, color: Colors.outline },
    signOutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        margin: 20,
        marginTop: 28,
        borderRadius: 14,
        paddingVertical: 16,
        borderWidth: 2,
        borderColor: Colors.errorContainer,
    },
    signOutEmoji: { fontSize: 18 },
    signOutText: { fontSize: 15, fontWeight: '700', color: Colors.error },
    version: { textAlign: 'center', fontSize: 12, color: Colors.outline, marginBottom: 8 },
});

export default ProfileScreen;
