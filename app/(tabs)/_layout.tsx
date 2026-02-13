import { Tabs } from 'expo-router';
import React from 'react';
import {
  Bell,
  House,
  TvMinimalPlay,
  User,
} from "lucide-react-native";
import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "dark"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <House />,
        }}
      />
      <Tabs.Screen
        name="live"
        options={{
          title: "Live & Video",
          tabBarIcon: ({ color }) => <TvMinimalPlay />,
        }}
      />
      <Tabs.Screen
        name="notifikasi"
        options={{
          title: "Notifikasi",
          tabBarIcon: ({ color }) => <Bell />,
        }}
      />
      <Tabs.Screen
        name="  saya"
        options={{
          title: "Saya",
          tabBarIcon: ({ color }) => <User />,
        }}
      />
    </Tabs>
  );
}
