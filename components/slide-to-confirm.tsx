import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import Animated, {
  Extrapolate,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { ChevronsRight, Loader } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { Spinner } from '@/components/ui/spinner';
import { useTheme } from '@/hooks/use-theme';

const HEIGHT = 58;
const THUMB = 48;
const PADDING = 4;

interface SlideToConfirmProps {
  onConfirm: () => void | Promise<void>;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  text?: string;
}

export interface SlideToConfirmRef {
  reset: () => void;
}

export const SlideToConfirm = forwardRef<SlideToConfirmRef, SlideToConfirmProps>(
  ({ onConfirm, className, disabled, loading, text = 'Slide to confirm' }, ref) => {
    const { colors } = useTheme();
    const [width, setWidth] = useState(0);
    const translateX = useSharedValue(0);
    const hasTriggeredHaptic = useSharedValue(false);
    const hapticStep = useSharedValue(0);
    const maxTranslate = width - THUMB - PADDING * 2 - 4;

    useImperativeHandle(ref, () => ({
      reset: () => {
        translateX.value = withSpring(0, { damping: 20, stiffness: 200, overshootClamping: true });
        hapticStep.value = 0;
      },
    }));

    const onLayout = (event: LayoutChangeEvent) => {
      setWidth(event.nativeEvent.layout.width);
    };

    const panGesture = Gesture.Pan()
      .enabled(!loading && !disabled)
      .onUpdate((e) => {
        if (width > 0) {
          translateX.value = Math.min(Math.max(0, e.translationX), maxTranslate);

          // Accumulation haptics
          const progress = translateX.value / maxTranslate;
          const currentStep = Math.floor(progress * 10);
          if (currentStep !== hapticStep.value) {
            runOnJS(Haptics.selectionAsync)();
            hapticStep.value = currentStep;
          }

          if (translateX.value >= maxTranslate * 0.95 && !hasTriggeredHaptic.value) {
            runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Medium);
            hasTriggeredHaptic.value = true;
          } else if (translateX.value < maxTranslate * 0.95 && hasTriggeredHaptic.value) {
            hasTriggeredHaptic.value = false;
          }
        }
      })
      .onEnd(() => {
        if (width > 0 && translateX.value > maxTranslate * 0.95) {
          translateX.value = withSpring(maxTranslate, { damping: 20, stiffness: 200, overshootClamping: true });
          runOnJS(onConfirm)();
          runOnJS(Haptics.notificationAsync)(Haptics.NotificationFeedbackType.Success);
        } else {
          translateX.value = withSpring(0, { damping: 20, stiffness: 200, overshootClamping: true });
        }
        hasTriggeredHaptic.value = false;
        hapticStep.value = 0;
      });

    const thumbStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    const progressStyle = useAnimatedStyle(() => {
      const isAtEnd = translateX.value >= maxTranslate * 0.99;

      return {
        // width: loading ? withSpring(width) : translateX.value + THUMB / 2 + PADDING - 4,
        width: translateX.value + THUMB / 2 + PADDING - 4,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
      };
    });

    const textStyle = useAnimatedStyle(() => ({
      opacity: loading ? 1 : interpolate(translateX.value, [0, maxTranslate * 0.5], [1, 0], Extrapolate.CLAMP),
    }));

    return (
      <View
        onLayout={onLayout}
        className={cn(
          'bg-background border-2 border-primary p-1 w-full h-15 relative overflow-hidden rounded-full justify-center',
          className,
          {
            'opacity-50': disabled,
          },
        )}
      >
        <Animated.View style={[styles.progress, progressStyle]} className={`bg-primary my-1 left-1 top-0 bottom-0`} />
        <Animated.Text
          allowFontScaling={false}
          style={[textStyle]}
          className={`self-center ${disabled ? 'text-muted-foreground' : 'text-foreground'} absolute font-semibold`}
        >
          {loading ? <Spinner color={colors.background} /> : text}
        </Animated.Text>

        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[styles.thumb, thumbStyle]}
            className={`bg-primary shadow-sm flex justify-center items-center`}
          >
            <ChevronsRight />
          </Animated.View>
        </GestureDetector>
      </View>
    );
  },
);

SlideToConfirm.displayName = 'SlideToConfirm';

const styles = StyleSheet.create({
  progress: {
    position: 'absolute',
    borderRadius: HEIGHT / 2,
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
  },
});
