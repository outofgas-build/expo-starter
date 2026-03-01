import { Keyboard, Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/use-theme';
import { Banana, Smartphone } from 'lucide-react-native';
import { Image } from 'expo-image';
import { useLogin } from '@privy-io/expo/ui';
import { useLoginWithEmail, useLoginWithOAuth } from '@privy-io/expo';
import { Text } from '@/components/ui/text';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Toast } from 'toastify-react-native';
import { Spinner } from '@/components/ui/spinner';
import LoginWithCodeModal from '@/components/modals/login-with-code';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Input } from '@/components/ui/input';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const { loginWithCode, sendCode } = useLoginWithEmail();
  const { login } = useLogin();
  const loginWithCodeRef = useRef<BottomSheetModal>(null);

  const oauth = useLoginWithOAuth({
    onError: (err) => {
      console.log(err);
    },
  });

  const { theme, colors } = useTheme();

  const can = input.includes('@') && input.includes('.');

  const onSendCode = async () => {
    try {
      Keyboard.dismiss();
      setLoading(true);
      await sendCode({
        email: input,
      });
      loginWithCodeRef.current?.present({ input });
    } catch (e) {
      console.error(e);
      Toast.error(e instanceof Error ? e.message : String(e));
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }} edges={['top']}>
      <LinearGradient
        colors={[colors.primary, colors.primary]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}
      >
        <View className="flex-1 items-center relative bg-card rounded-t-[40px] text-white pb-24 px-6">
          <View className={'w-10 h-1 bg-foreground rounded-full mt-2 mb-10'} />
          <Banana color={colors.primary} size={100} />
          <Text className={'text-3xl font-semibold text-foreground mt-4 mb-10'}>Log in</Text>
          <Text className={'w-full font-semibold mb-2'}>Email</Text>
          <Input
            value={input}
            onChangeText={setInput}
            inputMode={'text'}
            placeholder="Please enter your email or phone"
            className={'border rounded-xl border-secondary px-4 py-3 h-12 text-foreground bg-muted w-full mb-4'}
          />
          <Button
            size={'lg'}
            className={'rounded-xl w-full mb-3 flex-row gap-1'}
            disabled={!can || loading}
            onPress={onSendCode}
          >
            {loading && <Spinner />}
            <Text>Next</Text>
          </Button>
          <View className="w-full gap-3 mt-auto flex-1">
            <View className={'flex-row my-1 relative'}>
              <View className={'absolute left-1/2 -translate-x-1/2 bg-card px-3 top-1 z-10'}>
                <Text className={'text-muted-foreground'}>or</Text>
              </View>
              <Separator decorative={true} orientation="horizontal" className={'w-full flex-row my-4 grow bg-muted'} />
            </View>

            <Pressable
              onPress={() => {
                oauth.login({ provider: 'google' });
              }}
            >
              <View
                className={
                  'flex flex-row p-3 border border-foreground/10 bg-muted rounded-lg items-center gap-3 justify-center'
                }
              >
                <Image source={require('@/assets/images/google.png')} style={{ width: 26, height: 26 }} />
                <Text className="font-semibold">Continue with Google</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={async () => {
                try {
                  await login({ loginMethods: ['sms'] });
                } catch (e) {
                  console.log(e);
                }
              }}
            >
              <View
                className={
                  'flex flex-row p-3 border border-foreground/10 bg-muted rounded-lg items-center gap-3 justify-center'
                }
              >
                <Smartphone size={26} color={colors.foreground} />
                <Text className="font-semibold">Continue with Phone</Text>
              </View>
            </Pressable>
          </View>
        </View>
        <LoginWithCodeModal ref={loginWithCodeRef} />
      </LinearGradient>
    </SafeAreaView>
  );
}
