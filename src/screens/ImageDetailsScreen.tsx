import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    Alert,
    ActivityIndicator,
    Modal,
    StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import RNFetchBlob from 'react-native-blob-util';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleFavorite } from '../redux/slices/gallerySlice';
import { RootStackParamList } from '../types';

const { width, height } = Dimensions.get('window');

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ImageDetails'>;
    route: RouteProp<RootStackParamList, 'ImageDetails'>;
};

export const ImageDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
    const { image } = route.params;
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const favorites = useAppSelector(s => s.gallery.favorites);
    const currentUser = useAppSelector(s => s.auth.currentUser);

    const [fullScreen, setFullScreen] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const isFavorite = favorites.includes(image.id);

    const fullUrl = `https://picsum.photos/id/${image.id}/1200/800`;
    const thumbUrl = `https://picsum.photos/id/${image.id}/800/600`;

    const handleToggleFavorite = useCallback(() => {
        if (currentUser?.id) {
            dispatch(toggleFavorite({ imageId: image.id, userId: currentUser.id }));
        }
    }, [dispatch, image.id, currentUser?.id]);

    const handleDownload = useCallback(async () => {
        setDownloading(true);
        try {
            const fileName = `picsum_${image.id}_${Date.now()}.jpg`;
            const downloadPath = `${RNFetchBlob.fs.dirs.PictureDir}/${fileName}`;

            await RNFetchBlob.config({
                path: downloadPath,
                fileCache: true,
                addAndroidDownloads: {
                    useDownloadManager: true,
                    notification: true,
                    path: downloadPath,
                    description: `Downloading image by ${image.author}`,
                    mime: 'image/jpeg',
                    mediaScannable: true,
                },
            }).fetch('GET', fullUrl);

            Alert.alert('✅ Saved', 'Image saved to your gallery!');
        } catch {
            Alert.alert('Download Failed', 'Could not download the image. Please try again.');
        } finally {
            setDownloading(false);
        }
    }, [image, fullUrl]);

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar barStyle="light-content" />

            {/* Full-screen modal */}
            <Modal
                visible={fullScreen}
                animationType="fade"
                statusBarTranslucent
            >
                <View style={styles.fullscreenContainer}>
                    <Image
                        source={{ uri: fullUrl }}
                        style={styles.fullscreenImage}
                        resizeMode="contain"
                    />
                    <View style={styles.fullscreenOverlay}>
                        <TouchableOpacity
                            style={styles.closeBtn}
                            onPress={() => setFullScreen(false)}
                        >
                            <Text style={styles.closeBtnTxt}>✕</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.fsDownloadBtn, downloading && { opacity: 0.7 }]}
                            onPress={handleDownload}
                            disabled={downloading}
                        >
                            {downloading ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <Text style={styles.fsDownloadTxt}>⬇ Download</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                {/* Image with tap to fullscreen */}
                <TouchableOpacity onPress={() => setFullScreen(true)} activeOpacity={0.95}>
                    {!imageLoaded && (
                        <View style={[styles.imagePlaceholder, { backgroundColor: theme.border }]}>
                            <ActivityIndicator color={theme.primary} />
                        </View>
                    )}
                    <Image
                        source={{ uri: thumbUrl }}
                        style={[styles.heroImage, !imageLoaded && { position: 'absolute' }]}
                        resizeMode="cover"
                        onLoad={() => setImageLoaded(true)}
                    />
                    <View style={styles.expandHint}>
                        <Text style={styles.expandTxt}>⛶ Tap to expand</Text>
                    </View>
                </TouchableOpacity>

                {/* Info Card */}
                <View style={[styles.infoCard, { backgroundColor: theme.surface }]}>
                    <View style={styles.infoRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.authorName, { color: theme.text }]}>
                                {image.author}
                            </Text>
                            <Text style={[styles.imageId, { color: theme.textSecondary }]}>
                                Image ID: {image.id}
                            </Text>
                            <Text style={[styles.dimensions, { color: theme.textSecondary }]}>
                                {image.width} × {image.height} px
                            </Text>
                        </View>
                        <TouchableOpacity
                            onPress={handleToggleFavorite}
                            style={[styles.favBtn, { backgroundColor: theme.primaryLight }]}
                        >
                            <Text style={[styles.heart, { color: isFavorite ? theme.favorite : theme.textSecondary }]}>
                                {isFavorite ? '♥' : '♡'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Actions */}
                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={[styles.actionBtn, { backgroundColor: theme.primary }]}
                            onPress={() => setFullScreen(true)}
                        >
                            <Text style={styles.actionBtnTxt}>⛶  Full Screen</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.actionBtn,
                                { backgroundColor: theme.success, opacity: downloading ? 0.7 : 1 },
                            ]}
                            onPress={handleDownload}
                            disabled={downloading}
                        >
                            {downloading ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <Text style={styles.actionBtnTxt}>⬇  Download</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Original link */}
                    <View style={[styles.linkRow, { borderTopColor: theme.border }]}>
                        <Text style={[styles.linkLabel, { color: theme.textSecondary }]}>
                            Source
                        </Text>
                        <Text style={[styles.linkUrl, { color: theme.primary }]} numberOfLines={1}>
                            {image.url}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    heroImage: { width: '100%', height: width * 0.65 },
    imagePlaceholder: { width: '100%', height: width * 0.65, justifyContent: 'center', alignItems: 'center' },
    expandHint: {
        position: 'absolute',
        bottom: 10,
        right: 12,
        backgroundColor: '#00000066',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    expandTxt: { color: '#fff', fontSize: 12 },
    infoCard: {
        margin: 16,
        borderRadius: 16,
        padding: 20,
        elevation: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },
    infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
    authorName: { fontSize: 20, fontWeight: '700' },
    imageId: { fontSize: 13, marginTop: 4 },
    dimensions: { fontSize: 12, marginTop: 2 },
    favBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    heart: { fontSize: 24 },
    actions: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    actionBtn: {
        flex: 1,
        height: 46,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionBtnTxt: { color: '#fff', fontWeight: '600', fontSize: 14 },
    linkRow: {
        borderTopWidth: StyleSheet.hairlineWidth,
        paddingTop: 14,
    },
    linkLabel: { fontSize: 11, marginBottom: 4 },
    linkUrl: { fontSize: 12 },
    // Full screen styles
    fullscreenContainer: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
    },
    fullscreenImage: { width, height },
    fullscreenOverlay: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    closeBtn: {
        backgroundColor: '#00000077',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeBtnTxt: { color: '#fff', fontSize: 18, fontWeight: '600' },
    fsDownloadBtn: {
        backgroundColor: '#00000077',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    fsDownloadTxt: { color: '#fff', fontWeight: '600' },
});
