import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { cn } from '@/lib/utils';
import { OTPInput, OTPInputRef, SlotProps } from 'input-otp-native';
import { useLoginWithEmail } from '@privy-io/expo';
import { Spinner } from '@/components/ui/spinner';
import BaseBottomSheetModal from '@/components/modals/base-bottom-sheet-modal';

function Slot({ char, isActive, hasFakeCaret }: SlotProps) {
  const isFilled = char !== null;
  return (
    <View
      className={cn('w-12.5 h-12.5 items-center justify-center border rounded-lg bg-white text-foreground', {
        'border-success': isActive,
        'text-success': isFilled,
      })}
    >
      {isFilled && (
        <Text
          className={cn('text-2xl font-medium text-white', {
            'text-success': isFilled,
          })}
        >
          {char}
        </Text>
      )}
      {hasFakeCaret && <FakeCaret />}
    </View>
  );
}

function FakeCaret() {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(0, { duration: 500 }), withTiming(1, { duration: 500 })),
      -1,
      true,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const baseStyle = {
    width: 2,
    height: 28,
    backgroundColor: '#000',
    borderRadius: 1,
  };

  return (
    <View className="absolute w-full h-full items-center justify-center">
      <Animated.View style={[baseStyle, animatedStyle]} />
    </View>
  );
}

interface Props {}

export type LoginWithCodeModalHandle = {
  present: (params: { input: string }) => void;
};

const LoginWithCodeModal = forwardRef<LoginWithCodeModalHandle, Props>(({}, ref) => {
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [input, setInput] = useState('');
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const { loginWithCode, sendCode } = useLoginWithEmail();

  useImperativeHandle(ref, () => ({
    present: (params) => {
      // Store the passed data in state
      console.log('pass', params);
      setInput(params.input);
      bottomSheetRef.current?.present();
    },
  }));

  const inputRef = useRef<OTPInputRef>(null);
  const onLogin = async (code: string) => {
    try {
      setLoading(true);
      Keyboard.dismiss();
      await loginWithCode({ code, email: input });
      await new Promise((resolve) => setTimeout(resolve, 1000));
      bottomSheetRef.current?.close();
    } catch (e) {
      console.error(e);
      setError('Invalid code');
      inputRef.current?.clear();
    }
    setLoading(false);
  };

  const onComplete = async (code: string) => {
    // Alert.alert('Completed with code:', code);
    setCode(code);
    await onLogin(code);
  };

  const onChange = (value: string) => {
    setError('');
    setCode(value);
  };

  return (
    <BaseBottomSheetModal
      ref={bottomSheetRef}
      title={'Enter confirmation code'}
      snapPoints={['93%']}
      enablePanDownToClose={false}
      enableBackdropDismiss={false}
    >
      <View className="w-full gap-3">
        <Text className={'text-muted-foreground'}>Please check {input} for a message with your login code.</Text>

        <OTPInput
          ref={inputRef}
          onComplete={onComplete}
          onChange={onChange}
          maxLength={6}
          autoFocus={true}
          render={({ slots }) => (
            <View className="flex-row gap-2 items-center justify-center my-4">
              {slots.map((slot, idx) => (
                <Slot key={idx} {...slot} />
              ))}
            </View>
          )}
        />
        <View className={'h-6'}>{error && <Text className={'text-destructive'}>{error}</Text>}</View>
        <Button size={'lg'} className={'w-full'} onPress={() => onLogin(code)} disabled={loading}>
          {loading && <Spinner />}
          <Text>Confirm</Text>
        </Button>
      </View>
    </BaseBottomSheetModal>
  );
});

LoginWithCodeModal.displayName = 'LoginWithCodeModal';

export default LoginWithCodeModal;
