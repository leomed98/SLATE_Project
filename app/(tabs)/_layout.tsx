// app/(tabs)/_layout.tsx

import React from "react";
import { Stack } from "expo-router";
import FloatingTabBar, { TabBarItem } from "@/components/FloatingTabBar";

const tabs: TabBarItem[] = [
  {
    name: "(home)",          // folder: app/(tabs)/(home)/index.tsx
    route: "(home)",
    icon: "home",
    label: "Home",
  },
  {
    name: "camera",          // file: app/(tabs)/camera.tsx or camera/index.tsx
    route: "camera",
    icon: "videocam",
    label: "Camera",
  },
  {
    name: "clips",           // file: app/(tabs)/clips.tsx
    route: "clips",
    icon: "video_library",
    label: "Clips",
  },
  {
    name: "activity",        // file: app/(tabs)/activity.tsx
    route: "activity",
    icon: "list",
    label: "Activity",
  },
  {
    name: "settings",        // file: app/(tabs)/settings.tsx
    route: "settings",
    icon: "settings",
    label: "Settings",
  },
];

export default function TabLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "none",
        }}
      >
        <Stack.Screen name="(home)" />
        <Stack.Screen name="camera" />
        <Stack.Screen name="clips" />
        <Stack.Screen name="activity" />
        <Stack.Screen name="settings" />
      </Stack>

      {/* Custom floating bottom tab bar */}
      <FloatingTabBar tabs={tabs} />
    </>
  );
}
