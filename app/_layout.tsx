import { FloatingDevTools, type InstalledApp } from "@react-buoy/core";
import { EnvVarsModal, createEnvVarConfig, envVar } from "@react-buoy/env";
import { NetworkModal } from "@react-buoy/network";
import { ReactQueryDevToolsModal, WifiToggle } from "@react-buoy/react-query";
import {
  EnvLaptopIcon,
  Globe,
  ReactQueryIcon,
  StorageStackIcon,
} from "@react-buoy/shared-ui";
import { StorageModalWithTabs } from "@react-buoy/storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';


import 'react-native-reanimated';
import '../styles/global.css';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const queryClientRef = useRef<QueryClient | null>(null);
  if (!queryClientRef.current) {
    queryClientRef.current = new QueryClient({});
  }

  // Configure environment variables to validate
  const requiredEnvVars = createEnvVarConfig([
    envVar("EXPO_PUBLIC_API_URL").exists(),
    envVar("EXPO_PUBLIC_DEBUG_MODE").withType("boolean").build(),
    envVar("EXPO_PUBLIC_ENVIRONMENT").withValue("development").build(),
  ]);

  // Configure storage keys to monitor
  const requiredStorageKeys = useMemo(
    () => [
      {
        key: "@app/session",
        expectedType: "string",
        description: "Current user session token",
        storageType: "async",
      },
      {
        key: "@app/settings:theme",
        expectedValue: "dark",
        description: "Preferred theme",
        storageType: "async",
      },
    ],
    []
  );

  // Configure all development tools
  const installedApps: InstalledApp[] = useMemo(
    () => [
      {
        id: "env",
        name: "ENV",
        description: "Environment variables debugger",
        slot: "both",
        icon: ({ size }) => <EnvLaptopIcon size={size} color="#9f6" />,
        component: EnvVarsModal,
        props: { requiredEnvVars },
      },
      {
        id: "network",
        name: "NETWORK",
        description: "Network request logger",
        slot: "both",
        icon: ({ size }) => <Globe size={size} color="#38bdf8" />,
        component: NetworkModal,
        props: {},
      },
      {
        id: "storage",
        name: "STORAGE",
        description: "AsyncStorage browser",
        slot: "both",
        icon: ({ size }) => <StorageStackIcon size={size} color="#38f8a7" />,
        component: StorageModalWithTabs,
        props: { requiredStorageKeys },
      },
      {
        id: "query",
        name: "REACT QUERY",
        description: "React Query inspector",
        slot: "both",
        icon: ({ size }) => <ReactQueryIcon size={size} colorPreset="red" />,
        component: ReactQueryDevToolsModal,
        props: {},
      },
      {
        id: "wifi-toggle",
        name: "WIFI TOGGLE",
        description: "Toggle offline mode",
        slot: "both",
        icon: ({ size }) => <WifiToggle size={size} />,
        component: () => <></>,
        props: {},
      },
    ],
    [requiredEnvVars, requiredStorageKeys]
  );

  const [loaded] = useFonts({
    Minecraftia: require('../assets/fonts/Minecraftia-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClientRef.current!}>
      <SafeAreaView style={{ flex:1, backgroundColor: '#0f172b' }}>
        <Slot />
        <StatusBar style="light" />
      </SafeAreaView>
      <FloatingDevTools
        apps={installedApps}
        actions={{}}
        environment="local"
        userRole="admin"
      />
    </QueryClientProvider>
  );
}
