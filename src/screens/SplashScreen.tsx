import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Dimensions,
    StatusBar,
} from 'react-native';
import Colors from '../theme/colors';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }: any) => {
    const logoScale = useRef(new Animated.Value(0.3)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const textOpacity = useRef(new Animated.Value(0)).current;
    const textTranslate = useRef(new Animated.Value(20)).current;
    const progressWidth = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.parallel([
                Animated.spring(logoScale, {
                    toValue: 1,
                    tension: 60,
                    friction: 8,
                    useNativeDriver: true,
                }),
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
            ]),
            Animated.parallel([
                Animated.timing(textOpacity, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(textTranslate, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(progressWidth, {
                toValue: width,
                duration: 1800,
                useNativeDriver: false,
            }),
        ]).start(() => {
            setTimeout(() => navigation.replace('Onboarding'), 300);
        });
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceContainerLowest} />
            {/* Background circles */}
            <View style={[styles.bgCircle, styles.bgCircleTop]} />
            <View style={[styles.bgCircle, styles.bgCircleBottom]} />

            {/* Logo */}
            <Animated.View style={[styles.logoWrapper, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
                <View style={styles.logoGlass}>
                    <View style={styles.logoInner}>
                        <Text style={styles.logoEmoji}>📍</Text>
                        <View style={styles.logoMoonAccent}>
                            <Text style={styles.logoMoon}>☪</Text>
                        </View>
                    </View>
                </View>
            </Animated.View>

            {/* Branding */}
            <Animated.View style={{ opacity: textOpacity, transform: [{ translateY: textTranslate }], alignItems: 'center', marginTop: 32 }}>
                <Text style={styles.brandName}>HalalMap</Text>
                <Text style={styles.brandTagline}>Your global halal companion</Text>
            </Animated.View>

            {/* Progress bar */}
            <View style={styles.progressTrack}>
                <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.surfaceContainerLowest,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bgCircle: {
        position: 'absolute',
        borderRadius: 999,
        borderWidth: 0.5,
        borderColor: Colors.primary,
        opacity: 0.08,
    },
    bgCircleTop: {
        width: 380,
        height: 380,
        top: -100,
        left: -100,
    },
    bgCircleBottom: {
        width: 580,
        height: 580,
        bottom: -200,
        right: -200,
    },
    logoWrapper: {
        width: 128,
        height: 128,
        borderRadius: 64,
        backgroundColor: 'rgba(255,255,255,0.4)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    logoGlass: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: Colors.primaryContainer,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    logoInner: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoEmoji: {
        fontSize: 28,
    },
    logoMoonAccent: {
        position: 'absolute',
        top: -8,
        right: -12,
        backgroundColor: Colors.primaryFixed,
        borderRadius: 10,
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoMoon: {
        fontSize: 12,
    },
    brandName: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.onSurface,
        letterSpacing: -0.5,
    },
    brandTagline: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.outline,
        marginTop: 6,
        letterSpacing: 0.3,
    },
    progressTrack: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: Colors.surfaceContainerLow,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primaryContainer,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
    },
});

export default SplashScreen;
