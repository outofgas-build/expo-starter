import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/use-auth';
import { ResizeMode, Video } from 'expo-av';
import { useTheme } from '@/hooks/use-theme';
import { Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { Icon } from '@/components/ui/icon';

export default function TestScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(async () => {
    console.log('Refreshing home screen...');
    setRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1d1b18' }}>
      <Video
        source={require('@/assets/header.mp4')}
        style={{ height: 480, width: '100%', position: 'absolute' }}
        resizeMode={ResizeMode.COVER}
        useNativeControls={false}
        isLooping
        isMuted
        shouldPlay
        pointerEvents={'none'}
      />

      <View className="flex-1">
        <ScrollView
          className="bg-transparent"
          contentContainerStyle={{ paddingBottom: 120 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              progressBackgroundColor="#1d1b18"
              progressViewOffset={0}
              tintColor={'#fff'}
              colors={['#fff']}
            />
          }
        >
          <View className="flex-1">
            <Stack.Screen options={{ headerShown: false }} />
            <View className={'relative h-40 w-full overflow-hidden -mt-4'}>
              <View className="absolute top-6 left-0 right-0 z-10 flex flex-row justify-center items-center px-4">
                <Pressable
                  onPress={() => router.back()}
                  className="w-10 h-10 bg-white/20 rounded-full items-center justify-center backdrop-blur-md absolute left-4"
                >
                  <Icon as={ChevronLeft} size={24} color="white" />
                </Pressable>
                <View className={'flex-row items-center'}>
                  <Text className={'text-xl text-white font-bold ml-2'}>{id}</Text>
                </View>
              </View>
            </View>
            <View className={'px-4 gap-4'}>
              <Text variant={'h1'}>H1</Text>
              <Text variant={'h2'}>H2</Text>
              <Text variant={'h3'}>H3</Text>
              <Text variant={'h4'}>H4</Text>
              <Text variant={'large'}>Large</Text>
              <Text variant={'small'}>Small</Text>
              <Text variant={'blockquote'}>Blockquote</Text>
              <Text variant={'lead'}>Lead</Text>
              <Text variant={'muted'}>Muted</Text>
              <Text variant={'code'}>export default function Page() {}</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
