import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    TextInput,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Colors from '../theme/colors';
import { EXPLORE_CATEGORIES, NEARBY_PLACES } from '../data/mockData';

const ALL_PLACES = [
    ...NEARBY_PLACES,
    { id: '5', name: 'Madinah Grill', category: 'Food', type: 'restaurant', rating: 4.6, ratingCount: '540', distance: '1.1 mi', status: 'Open Now', priceLevel: '$$', isVerified: true, emoji: '🥙' },
    { id: '6', name: 'Al-Noor Islamic Centre', category: 'Mosque', type: 'mosque', distance: '2.3 mi', address: 'Whitechapel', nextJamat: '5:00 PM', emoji: '🕌' },
    { id: '7', name: 'Barakah Foods', category: 'Grocery', type: 'grocery', rating: 4.3, ratingCount: '212', distance: '0.6 mi', status: 'Open Now', priceLevel: '$', isVerified: false, emoji: '🛒' },
    { id: '8', name: 'Crescent Moon Cafe', category: 'Cafe', type: 'cafe', rating: 4.9, ratingCount: '1.1k', distance: '0.2 mi', status: 'Open Now', priceLevel: '$$', isVerified: true, emoji: '☕' },
];

const ExploreScreen = ({ navigation }: any) => {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    const filtered = ALL_PLACES.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchCat = activeCategory === 'all' || p.type === activeCategory;
        return matchSearch && matchCat;
    });

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceContainerLowest} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Explore</Text>
                <Text style={styles.headerSub}>Find halal places near you</Text>
            </View>

            {/* Search */}
            <View style={styles.searchRow}>
                <View style={styles.searchBar}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search restaurants, mosques..."
                        placeholderTextColor={Colors.outline}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <Text style={styles.filterBtnEmoji}>⚙️</Text>
                </TouchableOpacity>
            </View>

            {/* Category grid */}
            <View style={styles.categoriesSection}>
                <TouchableOpacity
                    style={[styles.categoryAll, activeCategory === 'all' && styles.categoryAllActive]}
                    onPress={() => setActiveCategory('all')}
                >
                    <Text style={[styles.categoryAllText, activeCategory === 'all' && styles.categoryAllTextActive]}>
                        All
                    </Text>
                </TouchableOpacity>
                <FlatList
                    data={EXPLORE_CATEGORIES}
                    keyExtractor={i => i.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[styles.categoryChip, activeCategory === item.id && styles.categoryChipActive]}
                            onPress={() => setActiveCategory(item.id)}
                        >
                            <Text style={styles.categoryChipEmoji}>{item.emoji}</Text>
                            <Text style={[styles.categoryChipLabel, activeCategory === item.id && styles.categoryChipLabelActive]}>
                                {item.label}
                            </Text>
                            <View style={[styles.categoryCount, activeCategory === item.id && styles.categoryCountActive]}>
                                <Text style={[styles.categoryCountText, activeCategory === item.id && styles.categoryCountTextActive]}>
                                    {item.count}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>

            {/* Results */}
            <FlatList
                data={filtered}
                keyExtractor={i => i.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.listItem}
                        onPress={() =>
                            navigation.navigate(
                                item.type === 'mosque' ? 'MosqueDetail' : 'RestaurantDetail',
                                { place: item },
                            )
                        }
                    >
                        <View style={[styles.listItemImg, { backgroundColor: item.type === 'mosque' ? `${Colors.secondary}22` : `${Colors.primary}15` }]}>
                            <Text style={styles.listItemEmoji}>{item.emoji}</Text>
                        </View>
                        <View style={styles.listItemBody}>
                            <View style={styles.listItemRow}>
                                <Text style={styles.listItemName} numberOfLines={1}>{item.name}</Text>
                                {item.isVerified && <Text style={styles.verifiedIcon}>✓</Text>}
                            </View>
                            <Text style={styles.listItemSub}>{item.category} · {item.distance}</Text>
                            <View style={styles.listItemTags}>
                                {item.status && (
                                    <View style={styles.openTag}>
                                        <Text style={styles.openTagText}>{item.status}</Text>
                                    </View>
                                )}
                                {item.nextJamat && (
                                    <View style={[styles.openTag, { backgroundColor: `${Colors.secondary}15` }]}>
                                        <Text style={[styles.openTagText, { color: Colors.secondary }]}>
                                            Next: {item.nextJamat}
                                        </Text>
                                    </View>
                                )}
                                {item.priceLevel && (
                                    <Text style={styles.priceText}>{item.priceLevel}</Text>
                                )}
                                {item.rating && (
                                    <Text style={styles.ratingText}>⭐ {item.rating}</Text>
                                )}
                            </View>
                        </View>
                        <View style={styles.listItemChevron}>
                            <Text style={styles.chevronText}>›</Text>
                        </View>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyEmoji}>🔍</Text>
                        <Text style={styles.emptyText}>No places found</Text>
                        <Text style={styles.emptySub}>Try adjusting your search or filters</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.surfaceContainerLowest },
    header: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 8 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: Colors.onSurface, letterSpacing: -0.5 },
    headerSub: { fontSize: 14, color: Colors.outline, marginTop: 4 },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 16,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLow,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 50,
    },
    searchIcon: { fontSize: 16, marginRight: 8 },
    searchInput: { flex: 1, fontSize: 15, color: Colors.onSurface },
    filterBtn: {
        width: 50,
        height: 50,
        borderRadius: 14,
        backgroundColor: Colors.surfaceContainerLow,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterBtnEmoji: { fontSize: 20 },
    categoriesSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 20,
        marginBottom: 16,
        gap: 8,
    },
    categoryAll: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 99,
        borderWidth: 1,
        borderColor: Colors.outlineVariant,
        marginRight: 4,
    },
    categoryAllActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    categoryAllText: { fontSize: 13, fontWeight: '600', color: Colors.onSurfaceVariant },
    categoryAllTextActive: { color: Colors.white },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 99,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}40`,
        backgroundColor: Colors.surfaceContainerLowest,
        marginRight: 8,
    },
    categoryChipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    categoryChipEmoji: { fontSize: 14 },
    categoryChipLabel: { fontSize: 13, fontWeight: '600', color: Colors.onSurfaceVariant },
    categoryChipLabelActive: { color: Colors.white },
    categoryCount: {
        backgroundColor: Colors.surfaceContainerLow,
        borderRadius: 99,
        paddingHorizontal: 6,
        paddingVertical: 1,
    },
    categoryCountActive: { backgroundColor: 'rgba(255,255,255,0.25)' },
    categoryCountText: { fontSize: 10, fontWeight: '700', color: Colors.outline },
    categoryCountTextActive: { color: Colors.white },
    list: { paddingHorizontal: 20, paddingBottom: 32 },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        shadowColor: Colors.onSurface,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: `${Colors.outlineVariant}20`,
    },
    listItemImg: {
        width: 64,
        height: 64,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    listItemEmoji: { fontSize: 28 },
    listItemBody: { flex: 1 },
    listItemRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    listItemName: { fontSize: 15, fontWeight: '700', color: Colors.onSurface, flex: 1 },
    verifiedIcon: { fontSize: 16, color: Colors.primary },
    listItemSub: { fontSize: 12, color: Colors.outline, marginTop: 2, marginBottom: 8 },
    listItemTags: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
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
    priceText: { fontSize: 10, fontWeight: '700', color: Colors.outline },
    ratingText: { fontSize: 11, fontWeight: '600', color: Colors.onSurface },
    listItemChevron: { paddingLeft: 8 },
    chevronText: { fontSize: 22, color: Colors.outline },
    empty: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: 12 },
    emptyText: { fontSize: 18, fontWeight: '700', color: Colors.onSurface },
    emptySub: { fontSize: 14, color: Colors.outline, marginTop: 6 },
});

export default ExploreScreen;
