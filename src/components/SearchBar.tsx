import React from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface Props {
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
}

export const SearchBar: React.FC<Props> = ({
    value,
    onChange,
    placeholder = 'Search by author name...',
}) => {
    const theme = useTheme();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.inputBg, borderColor: theme.border },
            ]}
        >
            <Text style={[styles.icon, { color: theme.textSecondary }]}>🔍</Text>
            <TextInput
                style={[styles.input, { color: theme.text }]}
                value={value}
                onChangeText={onChange}
                placeholder={placeholder}
                placeholderTextColor={theme.textSecondary}
                returnKeyType="search"
                autoCorrect={false}
                autoCapitalize="none"
            />
            {value.length > 0 && (
                <TouchableOpacity onPress={() => onChange('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Text style={[styles.clear, { color: theme.textSecondary }]}>✕</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 44,
        marginBottom: 12,
    },
    icon: { fontSize: 15, marginRight: 8 },
    input: { flex: 1, fontSize: 15 },
    clear: { fontSize: 15, paddingLeft: 8 },
});
