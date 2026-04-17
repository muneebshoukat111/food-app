import React, { useState, useEffect } from 'react';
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

const RamadanModeScreen = ({ navigation }: any) => {
    const [tasbihCount, setTasbihCount] = useState(0);
    const [activeDua, setActiveDua] = useState(0);

    const DUAS = [
        { title: 'Suhoor Dua', arabic: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ', translation: 'I intend to keep the fast for tomorrow in the month of Ramadan.' },
        { title: 'Iftar Dua', arabic: 'اللَّهُمَّ اِنِّى لَكَ صُمْتُ وَبِكَ امنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ اَفْطَرْتُ', translation: 'O Allah! I fasted for You and I believe in You and I put my trust in You and I break my fast with Your sustenance.' }
    ];

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor="#1B3A31" />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Ramadan Header */}
                <View style={styles.header}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Text style={styles.backIcon}>←</Text>
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Ramadan Mode</Text>
                        <View style={{ width: 24 }} />
                    </View>

                    <View style={styles.moonSection}>
                        <Text style={styles.moonEmoji}>🌙</Text>
                        <Text style={styles.ramadanDay}>Day 14 of Ramadan</Text>
                        <Text style={styles.hijriDate}>14 Ramadan 1445 AH</Text>
                    </View>
                </View>

                <View style={styles.content}>
                    {/* Fasting Card */}
                    <View style={styles.fastingCard}>
                        <View style={styles.fastingRow}>
                            <View style={styles.fastingItem}>
                                <Text style={styles.fastingLabel}>SUHOOR</Text>
                                <Text style={styles.fastingTime}>04:12 AM</Text>
                                <Text style={styles.fastingStatus}>Ends in 2h 15m</Text>
                            </View>
                            <View style={styles.fastingDivider} />
                            <View style={styles.fastingItem}>
                                <Text style={styles.fastingLabel}>IFTAR</Text>
                                <Text style={styles.fastingTime}>07:48 PM</Text>
                                <Text style={styles.fastingStatus}>In 12h 45m</Text>
                            </View>
                        </View>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: '35%' }]} />
                        </View>
                    </View>

                    {/* Tasbih Counter */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Digital Tasbih</Text>
                        <View style={styles.tasbihCard}>
                            <Text style={styles.tasbihCount}>{tasbihCount}</Text>
                            <TouchableOpacity
                                style={styles.tasbihBtn}
                                onPress={() => setTasbihCount(p => p + 1)}
                            >
                                <View style={styles.tasbihBtnInner}>
                                    <Text style={styles.tasbihBtnText}>TAP</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.resetBtn}
                                onPress={() => setTasbihCount(0)}
                            >
                                <Text style={styles.resetBtnText}>Reset</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Duas */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Daily Duas</Text>
                        <View style={styles.duaCard}>
                            <View style={styles.duaTabs}>
                                {DUAS.map((dua, i) => (
                                    <TouchableOpacity
                                        key={i}
                                        style={[styles.duaTab, activeDua === i && styles.duaTabActive]}
                                        onPress={() => setActiveDua(i)}
                                    >
                                        <Text style={[styles.duaTabText, activeDua === i && styles.duaTabTextActive]}>
                                            {dua.title}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                            <Text style={styles.duaArabic}>{DUAS[activeDua].arabic}</Text>
                            <Text style={styles.duaTranslation}>{DUAS[activeDua].translation}</Text>
                        </View>
                    </View>
                </View>
                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#F4F7F6' },
    header: {
        backgroundColor: '#1B3A31',
        paddingTop: 20,
        paddingBottom: 40,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFFFFF' },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
    moonSection: { alignItems: 'center', marginTop: 24 },
    moonEmoji: { fontSize: 48, marginBottom: 12 },
    ramadanDay: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
    hijriDate: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
    content: { paddingHorizontal: 20, marginTop: -30 },
    fastingCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 8,
    },
    fastingRow: { flexDirection: 'row', alignItems: 'center' },
    fastingItem: { flex: 1, alignItems: 'center' },
    fastingLabel: { fontSize: 10, fontWeight: '700', color: Colors.outline, letterSpacing: 1 },
    fastingTime: { fontSize: 20, fontWeight: '800', color: Colors.onSurface, marginTop: 4 },
    fastingStatus: { fontSize: 11, color: Colors.primary, fontWeight: '600', marginTop: 4 },
    fastingDivider: { width: 1, height: 40, backgroundColor: '#EEEEEE' },
    progressBar: {
        height: 6,
        backgroundColor: '#F0F0F0',
        borderRadius: 3,
        marginTop: 20,
        overflow: 'hidden',
    },
    progressFill: { height: '100%', backgroundColor: Colors.primary },
    section: { marginTop: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.onSurface, marginBottom: 16 },
    tasbihCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    tasbihCount: { fontSize: 64, fontWeight: '900', color: Colors.primary, marginBottom: 24 },
    tasbihBtn: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#F0F9F6',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: '#E1F2ED',
    },
    tasbihBtnInner: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    tasbihBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
    resetBtn: { marginTop: 20 },
    resetBtnText: { color: Colors.outline, fontWeight: '600' },
    duaCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    duaTabs: { flexDirection: 'row', gap: 12, marginBottom: 20 },
    duaTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 99,
        backgroundColor: '#F5F5F5',
    },
    duaTabActive: { backgroundColor: Colors.primary },
    duaTabText: { fontSize: 13, fontWeight: '600', color: Colors.outline },
    duaTabTextActive: { color: '#FFFFFF' },
    duaArabic: {
        fontSize: 22,
        textAlign: 'center',
        color: Colors.onSurface,
        lineHeight: 40,
        marginVertical: 16,
        fontFamily: 'System',
    },
    duaTranslation: {
        fontSize: 14,
        color: Colors.outline,
        textAlign: 'center',
        lineHeight: 22,
        fontStyle: 'italic',
    },
});

export default RamadanModeScreen;
