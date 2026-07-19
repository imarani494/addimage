import React, { useState, useCallback } from 'react';
import {
    View,
    FlatList,
    StyleSheet,
    Text,
} from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleFavorite } from '../redux/slices/gallerySlice';
import { PicsumImage, RootStackParamList, MainTabParamList } from '../types';
import { ImageCard } from '../components/ImageCard';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';

type Props = {
    navigation: CompositeNavigationProp<
        BottomTabNavigationProp<MainTabParamList, 'Favorites'>,
        NativeStackNavigationProp<RootStackParamList>
    >;
};

export const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { images, favorites } = useAppSelector(s => s.gallery);
    const currentUser = useAppSelector(s => s.auth.currentUser);
    const [searchQuery, setSearchQuery] = useState('');

    const favoriteImages = images.filter(img => favorites.includes(img.id));

    const filtered = searchQuery.trim()
        ? favoriteImages.filter(img =>
            img.author.toLowerCase().includes(searchQuery.trim().toLowerCase()),
        )
        : favoriteImages;

    const handleToggleFavorite = useCallback(
        (imageId: string) => {
            if (currentUser?.id) {
                dispatch(toggleFavorite({ imageId, userId: currentUser.id }));
            }
        },
        [dispatch, currentUser?.id],
    );

    const handleImagePress = useCallback(
        (image: PicsumImage) => {
            navigation.navigate('ImageDetails', { image });
        },
        [navigation],
    );

    const renderItem = ({ item }: { item: PicsumImage }) => (
        <ImageCard
            image={item}
            isFavorite={true}
            onPress={() => handleImagePress(item)}
            onToggleFavorite={() => handleToggleFavorite(item.id)}
        />
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
                <Text style={[styles.title, { color: theme.text }]}>Favorites</Text>
                <Text style={[styles.count, { color: theme.textSecondary }]}>
                    {favoriteImages.length} saved
                </Text>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    favoriteImages.length > 0 ? (
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search favorites..."
                        />
                    ) : null
                }
                ListEmptyComponent={
                    <EmptyState
                        icon="💔"
                        title={searchQuery ? 'No results found' : 'No favorites yet'}
                        subtitle={
                            searchQuery
                                ? `No favorites matching "${searchQuery}"`
                                : 'Tap the heart icon on any image to save it here'
                        }
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    title: { fontSize: 24, fontWeight: '700' },
    count: { fontSize: 13, marginTop: 2 },
    list: { padding: 16 },
    row: { justifyContent: 'space-between' },
});
