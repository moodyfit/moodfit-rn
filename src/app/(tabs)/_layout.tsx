import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import type { ColorValue } from 'react-native';

type IconName = keyof typeof Ionicons.glyphMap;
type IconProps = { color: ColorValue; size: number };

function tabIcon(name: IconName) {
  return function TabIcon({ color, size }: IconProps) {
    return <Ionicons name={name} color={color as string} size={size} />;
  };
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1A1A1A',
        tabBarInactiveTintColor: '#8A8A86',
        tabBarStyle: { backgroundColor: '#FAFAF8' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '홈',
          tabBarIcon: tabIcon('home-outline'),
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: '피드',
          tabBarIcon: tabIcon('grid-outline'),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: '챗봇',
          tabBarIcon: tabIcon('chatbubble-ellipses-outline'),
          tabBarLabel: () => null,
          tabBarAccessibilityLabel: '챗봇',
        }}
      />
      <Tabs.Screen
        name="closet"
        options={{
          title: '옷장',
          tabBarIcon: tabIcon('shirt-outline'),
        }}
      />
      <Tabs.Screen
        name="my"
        options={{
          title: '마이',
          tabBarIcon: tabIcon('person-outline'),
        }}
      />
    </Tabs>
  );
}
