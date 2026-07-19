import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../types';
import { HomeScreen } from '../screens/HomeScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { useTheme } from '../hooks/useTheme';
import { useAppSelector } from '../redux/hooks';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
    Home: { active: '🏠', inactive: '🏡' },
    Favorites: { active: '♥', inactive: '♡' },
    Profile: { active: '👤', inactive: '👤' },
};

export const MainTabNavigator: React.FC = () => {
    const theme = useTheme();
    const favorites = useAppSelector(s => s.gallery.favorites);

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.tabBar,
                    borderTopColor: theme.border,
                    paddingBottom: 6,
                    height: 62,
                },
                tabBarActiveTintColor: theme.tabBarActive,
                tabBarInactiveTintColor: theme.tabBarInactive,
                tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: -2 },
                tabBarIcon: ({ focused, color }) => {
                    const icons = TAB_ICONS[route.name];
                    return (
                        <Text style={{ fontSize: 20, color }}>
                            {focused ? icons.active : icons.inactive}
                        </Text>
                    );
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Gallery' }} />
            <Tab.Screen
                name="Favorites"
                component={FavoritesScreen}
                options={{
                    title: 'Favorites',
                    tabBarBadge: favorites.length > 0 ? favorites.length : undefined,
                    tabBarBadgeStyle: { backgroundColor: theme.primary, fontSize: 10 },
                }}
            />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};
