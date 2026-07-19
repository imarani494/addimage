import React, { useEffect, useCallback } from 'react';
import {
    View,
    FlatList,
    StyleSheet,
    Text,
    ActivityIndicator,
    RefreshControl,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
    loadImages,
    refreshImages,
    toggleFavorite,
    loadFavorites,
    setSearchQuery,
    setFilter,
    loadMoreImages,
} from '../redux/slices/gallerySlice';
import { toggleTheme } from '../redux/slices/themeSlice';
import { PicsumImage, RootStackParamList, MainTabParamList } from '../types';
import { useGalleryFilter } from '../hooks/useGalleryFilter';
import { useDebounce } from '../hooks/useDebounce';
import { ImageCard } from '../components/ImageCard';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { EmptyState } from '../components/EmptyState';
import { LoadingOverlay } from '../components/LoadingOverlay';

type Props = {
    navigation: CompositeNavigationProp<
        BottomTabNavigationProp<MainTabParamList, 'Home'>,
        NativeStackNavigationProp<RootStackParamList>
    >;
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { images, favorites, isLoading, isRefreshing, error, searchQuery, filter, currentPage } =
        useAppSelector(s => s.gallery);
    const currentUser = useAppSelector(s => s.auth.currentUser);
    const isDark = useAppSelector(s => s.theme.isDark);

    const [localSearch, setLocalSearch] = React.useState(searchQuery);
    const debouncedSearch = useDebounce(localSearch, 400);

    useEffect(() => {
        dispatch(setSearchQuery(debouncedSearch));
    }, [debouncedSearch, dispatch]);

    const { visible, hasMore } = useGalleryFilter(images, searchQuery, filter, currentPage);

    useEffect(() => {
        dispatch(loadImages());
        if (currentUser?.id) {
            dispatch(loadFavorites(currentUser.id));
        }
    }, [dispatch, currentUser?.id]);

    const handleRefresh = useCallback(() => {
        dispatch(refreshImages());
    }, [dispatch]);

    const handleLoadMore = useCallback(() => {
        if (hasMore) dispatch(loadMoreImages());
    }, [hasMore, dispatch]);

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

    const renderItem = useCallback(
        ({ item }: { item: PicsumImage }) => (
            <ImageCard
                image={item}
                isFavorite={favorites.includes(item.id)}
                onPress={() => handleImagePress(item)}
                onToggleFavorite={() => handleToggleFavorite(item.id)}
            />
        ),
        [favorites, handleImagePress, handleToggleFavorite],
    );

    const keyExtractor = useCallback((item: PicsumImage) => item.id, []);

    const renderFooter = () => {
        if (!hasMore) return null;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={theme.primary} />
            </View>
        );
    };

    if (isLoading && images.length === 0) {
        return <LoadingOverlay message="Loading gallery..." />;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar
                barStyle={isDark ? 'light-content' : 'dark-content'}
                backgroundColor={theme.background}
            />

            <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
                <View>
                    <Text style={[styles.greeting, { color: theme.textSecondary }]}>Welcome back,</Text>
                    <Text style={[styles.name, { color: theme.text }]}>
                        {currentUser?.fullName?.split(' ')[0] ?? 'User'} 👋
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={() => dispatch(toggleTheme())}
                    style={[styles.themeBtn, { backgroundColor: theme.primaryLight }]}
                >
                    <Text style={{ fontSize: 18 }}>{isDark ? '☀️' : '🌙'}</Text>
                </TouchableOpacity>
            </View>

            {error ? (
                <View style={[styles.errorBanner, { backgroundColor: theme.error + '20' }]}>
                    <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
                </View>
            ) : null}

            <FlatList
                data={visible}
                keyExtractor={keyExtractor}
                renderItem={renderItem}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.3}
                ListFooterComponent={renderFooter}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={handleRefresh}
                        colors={[theme.primary]}
                        tintColor={theme.primary}
                    />
                }
                ListHeaderComponent={
                    <View>
                        <SearchBar
                            value={localSearch}
                            onChange={text => setLocalSearch(text)}
                        />
                        <FilterBar
                            selected={filter}
                            onChange={f => dispatch(setFilter(f))}
                        />
                        <Text style={[styles.resultCount, { color: theme.textSecondary }]}>
                            {visible.length} image{visible.length !== 1 ? 's' : ''}
                        </Text>
                    </View>
                }
                ListEmptyComponent={
                    <EmptyState
                        icon="🖼️"
                        title="No images found"
                        subtitle={searchQuery ? `No results for "${searchQuery}"` : 'Try refreshing the gallery'}
                        actionLabel="Refresh"
                        onAction={handleRefresh}
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    greeting: { fontSize: 12 },
    name: { fontSize: 18, fontWeight: '700', marginTop: 2 },
    themeBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorBanner: { padding: 10, marginHorizontal: 16, marginTop: 8, borderRadius: 8 },
    errorText: { fontSize: 13, textAlign: 'center' },
    list: { padding: 16 },
    row: { justifyContent: 'space-between' },
    footerLoader: { paddingVertical: 16, alignItems: 'center' },
    resultCount: { fontSize: 12, marginBottom: 4 },
});
