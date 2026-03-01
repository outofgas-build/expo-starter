import React, { forwardRef, useCallback, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { X } from 'lucide-react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetProps,
  BottomSheetView,
  useBottomSheetTimingConfigs,
} from '@gorhom/bottom-sheet';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/use-theme';

interface BaseBottomSheetModalProps {
  title?: string;
  snapPoints?: BottomSheetProps['snapPoints'];
  children: React.ReactNode;
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  enableBackdropDismiss?: boolean;
  onChange?: (index: number, position: number, type: number) => void;
  showClose?: boolean;
  titleRightComponent?: React.ReactNode;
}

const BaseBottomSheetModal = forwardRef<BottomSheetModal, BaseBottomSheetModalProps>(
  (
    {
      title,
      enableDynamicSizing = false,
      enablePanDownToClose = true,
      enableBackdropDismiss = true,
      showClose = true,
      snapPoints,
      children,
      onChange,
      titleRightComponent,
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const handleClose = useCallback(() => (ref as React.RefObject<BottomSheetModal>)?.current?.dismiss(), [ref]);
    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          enableTouchThrough={false}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          pressBehavior={enableBackdropDismiss ? 'close' : 'none'}
          onPress={enableBackdropDismiss ? handleClose : undefined}
        />
      ),
      [enableBackdropDismiss, handleClose],
    );
    const resolvedSnapPoints = useMemo(() => {
      if (enableDynamicSizing) return undefined;
      return snapPoints || ['50%'];
    }, [enableDynamicSizing, snapPoints]);
    const animationConfigs = useBottomSheetTimingConfigs({
      duration: 380,
    });

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={resolvedSnapPoints}
        animationConfigs={animationConfigs}
        backdropComponent={renderBackdrop}
        enableDynamicSizing={enableDynamicSizing}
        enableOverDrag={false}
        backgroundStyle={{
          backgroundColor: colors.background,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
        }}
        handleIndicatorStyle={{ backgroundColor: colors.foreground }}
        onChange={onChange}
        enablePanDownToClose={enablePanDownToClose}
      >
        <BottomSheetView className={cn('px-6 pb-6 pt-3 rounded-t-32xl flex-1')}>
          <View className={cn('flex flex-row w-full items-center mb-6')}>
            <Text className={cn('text-xl font-bold')}>{title}</Text>
            {showClose && (
              <Pressable onPress={handleClose} className={'absolute right-0 -translate-y-1/2 top-1/2'}>
                <X size={24} color={colors.foreground} />
              </Pressable>
            )}
            <View className={'absolute right-0 -translate-y-1/2 top-1/2'}>{titleRightComponent}</View>
          </View>
          <View className="w-full gap-3 flex-1">{children}</View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

BaseBottomSheetModal.displayName = 'BaseBottomSheetModal';

export default BaseBottomSheetModal;
