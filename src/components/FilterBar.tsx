import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterOption } from '../types';
import { useTheme } from '../hooks/useTheme';

interface Props {
    selected: FilterOption;
    onChange: (val: FilterOption) => void;
}

const FILTERS: { label: string; value: FilterOption }[] = [
    { label: 'All', value: 'all' },
    { label: 'A – M', value: 'a-m' },
    { label: 'N – Z', value: 'n-z' },
];

export const FilterBar: React.FC<Props> = ({ selected, onChange }) => {
    const theme = useTheme();

    return (
        <View style={styles.container}>
            {FILTERS.map(f => (
                <TouchableOpacity
                    key={f.value}
                    onPress={() => onChange(f.value)}
                    style={[
                        styles.chip,
                        {
                            backgroundColor:
                                selected === f.value ? theme.primary : theme.inputBg,
                            borderColor:
                                selected === f.value ? theme.primary : theme.border,
                        },
                    ]}
                    activeOpacity={0.8}
                >
                    <Text
                        style={[
                            styles.label,
                            {
                                color:
                                    selected === f.value ? theme.textInverse : theme.text,
                            },
                        ]}
                    >
                        {f.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        borderWidth: 1,
    },
    label: { fontSize: 13, fontWeight: '500' },
});
