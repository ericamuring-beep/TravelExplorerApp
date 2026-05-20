import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: isDark ? '#111214' : '#F2F7FF',
          borderBottomWidth: 1,
          borderBottomColor: isDark ? '#2C2C2E' : '#D9E2FF',
        },
        headerTintColor: isDark ? '#FFFFFF' : '#1B1B1F',
        headerTitleStyle: {
          color: isDark ? '#FFFFFF' : '#1B1B1F',
          fontSize: 18,
          fontWeight: '600',
        },
        tabBarActiveTintColor: '#0A84FF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: isDark ? '#161618' : '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: isDark ? '#303033' : '#E5E5EA',
          paddingBottom: 8,
          height: 64,
        },
        tabBarButton: HapticTab,
        tabBarLabel: ({ focused, color, children }) => (
          <Text style={{ color, fontSize: 12, fontWeight: focused ? '600' : '400', marginTop: 4 }}>
            {children}
          </Text>
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: 'Travel Explorer',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
          tabBarLabel: 'Home',
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: 'Destinations',
          headerTitle: 'Destinations',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="book.fill" color={color} />,
          tabBarLabel: 'Destinations',
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Favorites',
          headerTitle: 'Favorites',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="bell.fill" color={color} />,
          tabBarLabel: 'Favorites',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
          tabBarLabel: 'Profile',
        }}
      />
    </Tabs>
  );
}
