import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Modal,
    FlatList,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { PREDEFINED_AVATARS } from '../utils/constants';

interface Props {
    selectedKey?: string;
    onSelect: (key: string) => void;
}

export const AvatarPicker: React.FC<Props> = ({ selectedKey, onSelect }) => {
    const theme = useTheme();
    const [visible, setVisible] = useState(false);

    const current = PREDEFINED_AVATARS.find(a => a.key === selectedKey);

    return (
        <>
            <TouchableOpacity
                onPress={() => setVisible(true)}
                style={styles.container}
                activeOpacity={0.8}
            >
                {current ? (
                    <Image source={{ uri: current.uri }} style={styles.avatar} />
                ) : (
                    <View
                        style={[styles.placeholder, { backgroundColor: theme.primaryLight }]}
                    >
                        <Text style={[styles.placeholderTxt, { color: theme.primary }]}>
                            👤
                        </Text>
                    </View>
                )}
                <View
                    style={[styles.editBadge, { backgroundColor: theme.primary }]}
                >
                    <Text style={styles.editTxt}>✎</Text>
                </View>
            </TouchableOpacity>

            <Modal visible={visible} transparent animationType="slide">
                <SafeAreaView style={[styles.overlay, { backgroundColor: theme.overlay }]}>
                    <View style={[styles.modal, { backgroundColor: theme.surface }]}>
                        <View style={styles.header}>
                            <Text style={[styles.headerTitle, { color: theme.text }]}>
                                Choose Avatar
                            </Text>
                            <TouchableOpacity onPress={() => setVisible(false)}>
                                <Text style={[styles.close, { color: theme.primary }]}>Done</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={PREDEFINED_AVATARS}
                            keyExtractor={a => a.key}
                            numColumns={3}
                            contentContainerStyle={styles.grid}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        onSelect(item.key);
                                        setVisible(false);
                                    }}
                                    style={[
                                        styles.gridItem,
                                        item.key === selectedKey && {
                                            borderColor: theme.primary,
                                            borderWidth: 3,
                                        },
                                    ]}
                                >
                                    <Image source={{ uri: item.uri }} style={styles.gridImg} />
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </SafeAreaView>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    container: { alignSelf: 'center', marginBottom: 20, position: 'relative' },
    avatar: { width: 90, height: 90, borderRadius: 45 },
    placeholder: {
        width: 90,
        height: 90,
        borderRadius: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderTxt: { fontSize: 36 },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 26,
        height: 26,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editTxt: { color: '#fff', fontSize: 13 },
    overlay: { flex: 1, justifyContent: 'flex-end' },
    modal: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
    },
    headerTitle: { fontSize: 17, fontWeight: '600' },
    close: { fontSize: 15, fontWeight: '500' },
    grid: { padding: 16, gap: 12 },
    gridItem: { borderRadius: 50, overflow: 'hidden', margin: 6 },
    gridImg: { width: 80, height: 80, borderRadius: 40 },
});
