import '../global.css';
import { PropsWithChildren, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { PrivyProvider } from '@privy-io/expo';
import { PrivyElements } from '@privy-io/expo/ui';
import { PortalHost } from '@rn-primitives/portal';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { bsc } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SmartWalletsProvider } from '@privy-io/expo/smart-wallets';
import Constants from 'expo-constants';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { privyConfig } from '@/lib/privy';
import { useTheme } from '@/hooks/use-theme';
import { ModalProvider } from '@/components/modals/provider';
import { AuthGate } from '@/components/auth-gate';

const queryClient = new QueryClient();

export default function Providers({ children }: PropsWithChildren) {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (setTheme) setTheme('dark');
  }, [setTheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <PrivyProvider
          appId={Constants.expoConfig?.extra?.privyAppId!}
          clientId={Constants.expoConfig?.extra?.privyClientId!}
          supportedChains={[bsc]}
          config={privyConfig}
        >
          <SmartWalletsProvider>
            <AuthGate>
              <BottomSheetModalProvider>
                {children}
                <ModalProvider />
                <PrivyElements config={{ appearance: { colorScheme: theme } }} />
                <StatusBar style={theme === 'light' ? 'dark' : 'light'} />
                <PortalHost />
              </BottomSheetModalProvider>
            </AuthGate>
          </SmartWalletsProvider>
        </PrivyProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
