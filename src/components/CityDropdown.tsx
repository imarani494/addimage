import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { CITIES } from '../utils/constants';

interface Props {
    value: string;
    onChange: (val: string) => void;
    error?: string;
    label?: string;
}

export const CityDropdown: React.FC<Props> = ({
    value,
    onChange,
    error,
    label = 'City',
}) => {
    const theme = useTheme();
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
            <TouchableOpacity
                style={[
                    styles.selector,
                    {
                        backgroundColor: theme.inputBg,
                        borderColor: error ? theme.error : theme.border,
                    },
                ]}
                onPress={() => setVisible(true)}
                activeOpacity={0.8}
            >
                <Text
                    style={[
                        styles.selectorText,
                        { color: value ? theme.text : theme.textSecondary },
                    ]}
                >
                    {value || 'Select city'}
                </Text>
                <Text style={{ color: theme.textSecondary }}>▼</Text>
            </TouchableOpacity>
            {error ? (
                <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
            ) : null}

            <Modal visible={visible} transparent animationType="slide">
                <SafeAreaView style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
                    <View style={[styles.modal, { backgroundColor: theme.surface }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>
                                Select City
                            </Text>
                            <TouchableOpacity onPress={() => setVisible(false)}>
                                <Text style={[styles.closeBtn, { color: theme.primary }]}>
                                    Close
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={CITIES}
                            keyExtractor={item => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.cityItem,
                                        item === value && { backgroundColor: theme.primaryLight },
                                    ]}
                                    onPress={() => {
                                        onChange(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={[styles.cityText, { color: theme.text }]}>
                                        {item}
                                    </Text>
                                    {item === value && (
                                        <Text style={{ color: theme.primary }}>✓</Text>
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </SafeAreaView>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: 14 },
    label: { fontSize: 13, fontWeight: '500', marginBottom: 6 },
    selector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 14,
        height: 50,
    },
    selectorText: { fontSize: 15 },
    error: { fontSize: 12, marginTop: 4 },
    modalOverlay: { flex: 1, justifyContent: 'flex-end' },
    modal: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '70%',
        paddingBottom: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E2E8F0',
    },
    modalTitle: { fontSize: 17, fontWeight: '600' },
    closeBtn: { fontSize: 15, fontWeight: '500' },
    cityItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 14,
    },
    cityText: { fontSize: 15 },
});
