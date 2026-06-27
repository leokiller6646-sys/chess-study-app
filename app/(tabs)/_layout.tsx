import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

function TabIcon({ emoji }: { emoji: string }) {
  return <Text style={{ fontSize: 22 }}>{emoji}</Text>;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '체스판',
          tabBarIcon: () => <TabIcon emoji="♟️" />,
        }}
      />
      <Tabs.Screen
        name="puzzles"
        options={{
          title: '퍼즐',
          tabBarIcon: () => <TabIcon emoji="🧩" />,
        }}
      />
      <Tabs.Screen
        name="lessons"
        options={{
          title: '레슨',
          tabBarIcon: () => <TabIcon emoji="📖" />,
        }}
      />
    </Tabs>
  );
}
