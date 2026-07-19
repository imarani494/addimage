import React, { memo } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { PicsumImage } from '../types';
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface Props {
    image: PicsumImage;
    isFavorite: boolean;
    onPress: () => void;
    onToggleFavorite: () => void;
}

export const ImageCard: React.FC<Props> = memo(
    ({ image, isFavorite, onPress, onToggleFavorite }) => {
        const theme = useTheme();
        const thumbUrl = `https://picsum.photos/id/${image.id}/300/200`;

        return (
            <TouchableOpacity
                style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}
                onPress={onPress}
                activeOpacity={0.9}
            >
                <Image
                    source={{ uri: thumbUrl }}
                    style={styles.image}
                    resizeMode="cover"
                />
                <View style={styles.info}>
                    <Text style={[styles.author, { color: theme.text }]} numberOfLines={1}>
                        {image.author}
                    </Text>
                    <Text style={[styles.id, { color: theme.textSecondary }]}>
                        ID: {image.id}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.favBtn}
                    onPress={onToggleFavorite}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                    <Text style={[styles.heart, { color: isFavorite ? theme.favorite : theme.border }]}>
                        {isFavorite ? '♥' : '♡'}
                    </Text>
                </TouchableOpacity>
            </TouchableOpacity>
        );
    },
);

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 16,
        elevation: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    image: {
        width: '100%',
        height: 140,
        backgroundColor: '#E2E8F0',
    },
    info: {
        padding: 10,
        paddingRight: 32,
    },
    author: {
        fontSize: 13,
        fontWeight: '600',
    },
    id: {
        fontSize: 11,
        marginTop: 2,
    },
    favBtn: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#00000055',
        borderRadius: 20,
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    heart: {
        fontSize: 16,
    },
});
