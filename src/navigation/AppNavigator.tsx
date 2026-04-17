import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import ScannerScreen from '../screens/ScannerScreen';
import PrayerTimesScreen from '../screens/PrayerTimesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RestaurantDetailScreen from '../screens/RestaurantDetailScreen';
import MosqueDetailScreen from '../screens/MosqueDetailScreen';
import RamadanModeScreen from '../screens/RamadanModeScreen';
import BusinessDashboardScreen from '../screens/BusinessDashboardScreen';
import Colors from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ITEMS = [
    { name: 'Home', emoji: '🏠', activeEmoji: '🏠' },
    { name: 'Explore', emoji: '🔭', activeEmoji: '🔭' },
    { name: 'Scanner', emoji: '📷', activeEmoji: '📷' },
    { name: 'Prayer', emoji: '🕌', activeEmoji: '🕌' },
    { name: 'Profile', emoji: '👤', activeEmoji: '👤' },
];

const CustomTabBar = ({ state, descriptors, navigation }: any) => (
    <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
            const isFocused = state.index === index;
            const tab = TAB_ITEMS[index];

            return (
                <TouchableOpacity
                    key={route.key}
                    style={[styles.tabItem, isFocused && styles.tabItemActive]}
                    onPress={() => navigation.navigate(route.name)}
                >
                    <Text style={styles.tabEmoji}>{tab.emoji}</Text>
                    <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                        {route.name.toUpperCase()}
                    </Text>
                </TouchableOpacity>
            );
        })}
    </View>
);

const MainTabs = () => (
    <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{ headerShown: false }}
    >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Explore" component={ExploreScreen} />
        <Tab.Screen name="Scanner" component={ScannerScreen} />
        <Tab.Screen name="Prayer" component={PrayerTimesScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
);

const AppNavigator = () => (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="RamadanMode" component={RamadanModeScreen} />
            <Stack.Screen name="BusinessDashboard" component={BusinessDashboardScreen} />
            <Stack.Screen
                name="RestaurantDetail"
                component={RestaurantDetailScreen}
                options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
                name="MosqueDetail"
                component={MosqueDetailScreen}
                options={{ animation: 'slide_from_right' }}
            />
        </Stack.Navigator>
    </NavigationContainer>
);

const styles = StyleSheet.create({
    tabBar: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.95)',
        paddingTop: 8,
        paddingBottom: 24,
        paddingHorizontal: 8,
        borderTopWidth: 0.5,
        borderTopColor: `${Colors.outlineVariant}40`,
        shadowColor: Colors.onSurface,
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.06,
        shadowRadius: 24,
        elevation: 16,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 4,
        borderRadius: 14,
    },
    tabItemActive: {
        backgroundColor: `${Colors.green}15`,
    },
    tabEmoji: { fontSize: 20, marginBottom: 2 },
    tabLabel: {
        fontSize: 9,
        fontWeight: '700',
        color: Colors.outline,
        letterSpacing: 0.5,
    },
    tabLabelActive: { color: Colors.green },
});

export default AppNavigator;
