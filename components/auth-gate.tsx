import { PropsWithChildren, useEffect, useRef } from 'react';
import { useIdentityToken } from '@privy-io/expo';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/hooks/use-auth';
import useInterval from '@/hooks/use-interval';
import * as SplashScreen from 'expo-splash-screen';
import { modalRefs } from '@/components/modals/registry';

void SplashScreen.preventAutoHideAsync();

export function AuthGate({ children }: PropsWithChildren<{}>) {
  const { getIdentityToken } = useIdentityToken();
  const { isReady, address, user, authenticated } = useAuth();
  const router = useRouter();
  const loadingSheetShownRef = useRef(false);
  const segments = useSegments();

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;

    const inAuthGroup = segments[0] === '(auth)';
    if (authenticated && inAuthGroup) {
      router.replace('/(tabs)');
    } else if (!authenticated && !inAuthGroup) {
      router.replace('/(auth)/login');
    }
  }, [isReady, authenticated, segments, router]);

  useEffect(() => {
    if (isReady && !!user && !authenticated && !loadingSheetShownRef.current) {
      modalRefs.loading.current?.present();
      loadingSheetShownRef.current = true;
    } else if (authenticated && loadingSheetShownRef.current) {
      modalRefs.loading.current?.dismiss();
      loadingSheetShownRef.current = false;
    }
  }, [isReady, user, authenticated]);

  useInterval(async () => {
    if (isReady && authenticated && address) {
      const token = await getIdentityToken();
      if (!token) return null;
    }
  }, 5000);

  useEffect(() => {
    if (authenticated && address) {
      const q = async () => {
        const token = await getIdentityToken();
        if (!token) return null;
      };
      void q();
    }
  }, [authenticated, address, getIdentityToken]);

  if (!isReady) return null;

  return <>{children}</>;
}
