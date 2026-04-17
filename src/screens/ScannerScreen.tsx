import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    ScrollView,
    Vibration,
} from 'react-native';
import Colors from '../theme/colors';

const MOCK_SCAN_RESULTS = [
    null,
    {
        name: 'Cadbury Dairy Milk',
        status: 'HALAL',
        statusColor: Colors.primary,
        certBody: 'HFA Certified',
        barcode: '5000159484695',
        ingredients: 'Milk, Sugar, Cocoa Butter, Cocoa mass, Skimmed Milk Powder, Lactose, Emulsifiers',
        allergens: 'Contains Milk, Soya',
        emoji: '🍫',
    },
    {
        name: "Walker's Ready Salted Crisps",
        status: 'DOUBTFUL',
        statusColor: '#F59E0B',
        certBody: 'No certification',
        barcode: '5000277025844',
        ingredients: 'Potatoes, Sunflower Oil, Salt. Natural flavouring',
        allergens: 'May contain Milk',
        emoji: '🧀',
    },
];

const ScannerScreen = () => {
    const [scanState, setScanState] = useState<'idle' | 'scanning' | 'result'>('idle');
    const [resultIdx, setResultIdx] = useState(0);

    const handleScan = () => {
        setScanState('scanning');
        setTimeout(() => {
            Vibration.vibrate(100);
            const idx = (Math.floor(Math.random() * 2)) + 1;
            setResultIdx(idx);
            setScanState('result');
        }, 2000);
    };

    const resetScan = () => {
        setScanState('idle');
        setResultIdx(0);
    };

    const result = MOCK_SCAN_RESULTS[resultIdx];

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor="#0A1A14" />

            {scanState !== 'result' ? (
                // Camera view
                <View style={styles.cameraView}>
                    {/* Scan overlay */}
                    <View style={styles.scanOverlay}>
                        {/* Corner brackets */}
                        <View style={styles.scanFrame}>
                            <View style={[styles.corner, styles.cornerTL]} />
                            <View style={[styles.corner, styles.cornerTR]} />
                            <View style={[styles.corner, styles.cornerBL]} />
                            <View style={[styles.corner, styles.cornerBR]} />
                            {/* Scan line */}
                            {scanState === 'scanning' && (
                                <View style={styles.scanLine} />
                            )}
                        </View>

                        <Text style={styles.scanLabel}>
                            {scanState === 'idle' ? 'Point camera at barcode' : 'Scanning...'}
                        </Text>
                    </View>

                    {/* Top gradient */}
                    <View style={styles.topGrad}>
                        <Text style={styles.scannerTitle}>Halal Scanner</Text>
                        <Text style={styles.scannerSub}>Scan any product barcode</Text>
                    </View>

                    {/* Bottom panel */}
                    <View style={styles.bottomPanel}>
                        <TouchableOpacity style={styles.scanBtn} onPress={handleScan}>
                            <View style={styles.scanBtnInner}>
                                <Text style={styles.scanBtnEmoji}>📷</Text>
                            </View>
                        </TouchableOpacity>
                        <Text style={styles.scanBtnLabel}>
                            {scanState === 'scanning' ? 'Scanning product...' : 'Tap to scan'}
                        </Text>

                        <View style={styles.bottomActions}>
                            <TouchableOpacity style={styles.bottomActionBtn}>
                                <Text style={styles.bottomActionEmoji}>🔦</Text>
                                <Text style={styles.bottomActionText}>Flash</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.bottomActionBtn}>
                                <Text style={styles.bottomActionEmoji}>📝</Text>
                                <Text style={styles.bottomActionText}>Manual</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.bottomActionBtn}>
                                <Text style={styles.bottomActionEmoji}>📋</Text>
                                <Text style={styles.bottomActionText}>History</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            ) : (
                // Result view
                <ScrollView style={styles.resultView} showsVerticalScrollIndicator={false}>
                    {/* Status header */}
                    <View style={[styles.resultHeader, { backgroundColor: result!.statusColor }]}>
                        <TouchableOpacity style={styles.backBtn} onPress={resetScan}>
                            <Text style={styles.backBtnText}>←</Text>
                        </TouchableOpacity>
                        <View style={styles.resultStatusContainer}>
                            <Text style={styles.resultStatusEmoji}>
                                {result!.status === 'HALAL' ? '✅' : '⚠️'}
                            </Text>
                            <Text style={styles.resultStatus}>{result!.status}</Text>
                            <Text style={styles.resultCertBody}>{result!.certBody}</Text>
                        </View>
                    </View>

                    <View style={styles.resultContent}>
                        {/* Product card */}
                        <View style={styles.productCard}>
                            <View style={styles.productImgWrapper}>
                                <Text style={styles.productEmoji}>{result!.emoji}</Text>
                            </View>
                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{result!.name}</Text>
                                <Text style={styles.productBarcode}>Barcode: {result!.barcode}</Text>
                            </View>
                        </View>

                        {/* Status badge large */}
                        <View style={[styles.statusBadgeLarge, { borderColor: result!.statusColor, backgroundColor: `${result!.statusColor}10` }]}>
                            <Text style={[styles.statusBadgeText, { color: result!.statusColor }]}>
                                {result!.status === 'HALAL' ? '☪ This product is HALAL certified' : '⚠ This product has Doubtful status'}
                            </Text>
                        </View>

                        {/* Ingredients */}
                        <View style={styles.detailCard}>
                            <Text style={styles.detailTitle}>🧪 Ingredients</Text>
                            <Text style={styles.detailText}>{result!.ingredients}</Text>
                        </View>

                        <View style={styles.detailCard}>
                            <Text style={styles.detailTitle}>⚠️ Allergens</Text>
                            <Text style={styles.detailText}>{result!.allergens}</Text>
                        </View>

                        {/* Actions */}
                        <View style={styles.resultActions}>
                            <TouchableOpacity style={styles.reportBtn}>
                                <Text style={styles.reportBtnText}>🚩 Report Issue</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.scanAgainBtn} onPress={resetScan}>
                                <Text style={styles.scanAgainText}>Scan Another</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#0A1A14' },
    cameraView: { flex: 1, position: 'relative' },
    scanOverlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(10,26,20,0.85)',
    },
    scanFrame: {
        width: 260,
        height: 180,
        position: 'relative',
        marginBottom: 24,
    },
    corner: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderColor: Colors.green,
        borderWidth: 3,
    },
    cornerTL: { top: 0, left: 0, borderBottomWidth: 0, borderRightWidth: 0 },
    cornerTR: { top: 0, right: 0, borderBottomWidth: 0, borderLeftWidth: 0 },
    cornerBL: { bottom: 0, left: 0, borderTopWidth: 0, borderRightWidth: 0 },
    cornerBR: { bottom: 0, right: 0, borderTopWidth: 0, borderLeftWidth: 0 },
    scanLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: '50%',
        height: 2,
        backgroundColor: Colors.green,
        opacity: 0.8,
    },
    scanLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        fontWeight: '500',
    },
    topGrad: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingTop: 20,
        paddingHorizontal: 24,
        paddingBottom: 40,
        backgroundColor: 'rgba(10,26,20,0.7)',
        alignItems: 'center',
    },
    scannerTitle: { fontSize: 20, fontWeight: '800', color: Colors.white, marginTop: 4 },
    scannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
    bottomPanel: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: 36,
        paddingTop: 28,
        paddingHorizontal: 24,
        backgroundColor: 'rgba(10,26,20,0.85)',
        alignItems: 'center',
    },
    scanBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: Colors.green,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    scanBtnInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scanBtnEmoji: { fontSize: 26 },
    scanBtnLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 24 },
    bottomActions: { flexDirection: 'row', gap: 32 },
    bottomActionBtn: { alignItems: 'center', gap: 4 },
    bottomActionEmoji: { fontSize: 24 },
    bottomActionText: { fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '600' },
    resultView: { flex: 1, backgroundColor: Colors.background },
    resultHeader: {
        paddingTop: 60,
        paddingBottom: 40,
        alignItems: 'center',
        position: 'relative',
    },
    backBtn: {
        position: 'absolute',
        top: 16,
        left: 16,
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.25)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backBtnText: { fontSize: 22, color: Colors.white },
    resultStatusContainer: { alignItems: 'center' },
    resultStatusEmoji: { fontSize: 48, marginBottom: 8 },
    resultStatus: { fontSize: 28, fontWeight: '900', color: Colors.white, letterSpacing: -0.5 },
    resultCertBody: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
    resultContent: { padding: 20 },
    productCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        gap: 14,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    productImgWrapper: {
        width: 72,
        height: 72,
        borderRadius: 14,
        backgroundColor: Colors.surfaceContainerLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    productEmoji: { fontSize: 38 },
    productInfo: { flex: 1 },
    productName: { fontSize: 17, fontWeight: '700', color: Colors.onSurface },
    productBarcode: { fontSize: 12, color: Colors.outline, marginTop: 4 },
    statusBadgeLarge: {
        borderRadius: 14,
        borderWidth: 2,
        padding: 14,
        marginBottom: 16,
        alignItems: 'center',
    },
    statusBadgeText: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
    detailCard: {
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    detailTitle: { fontSize: 14, fontWeight: '700', color: Colors.onSurface, marginBottom: 8 },
    detailText: { fontSize: 13, color: Colors.onSurfaceVariant, lineHeight: 20 },
    resultActions: { flexDirection: 'row', gap: 12, marginTop: 8, marginBottom: 40 },
    reportBtn: {
        flex: 1,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.errorContainer,
    },
    reportBtnText: { fontSize: 14, fontWeight: '700', color: Colors.error },
    scanAgainBtn: {
        flex: 1,
        backgroundColor: Colors.primary,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    scanAgainText: { fontSize: 14, fontWeight: '700', color: Colors.white },
});

export default ScannerScreen;
