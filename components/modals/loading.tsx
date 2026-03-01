import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Spinner } from '@/components/ui/spinner';
import { useTheme } from '@/hooks/use-theme';
import BaseBottomSheetModal from '@/components/modals/base-bottom-sheet-modal';

type LoadingModalProps = {
  title?: string;
  showClose?: boolean;
};

export type LoadingModalHandle = {
  present: (params?: { title?: string; showClose?: boolean }) => void;
  dismiss: () => void;
  close: () => void;
};

const LoadingModal = forwardRef<LoadingModalHandle, LoadingModalProps>(({ title = '', showClose = false }, ref) => {
  const { colors } = useTheme();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [modalTitle, setModalTitle] = useState(title);
  const [isShowClose, setIsShowClose] = useState(showClose);

  useImperativeHandle(ref, () => ({
    present: (params) => {
      setModalTitle(params?.title ?? title);
      setIsShowClose(params?.showClose ?? showClose);
      bottomSheetRef.current?.present();
    },
    dismiss: () => {
      bottomSheetRef.current?.dismiss();
    },
    close: () => {
      bottomSheetRef.current?.close();
    },
  }));

  return (
    <BaseBottomSheetModal
      ref={bottomSheetRef}
      title={modalTitle}
      enableDynamicSizing
      showClose={true}
      snapPoints={['100%']}
      enablePanDownToClose={isShowClose}
      enableBackdropDismiss={isShowClose}
    >
      <View className={'items-center justify-center pb-20 gap-6'}>
        <View>
          <Spinner color={colors.foreground} size={'large'} />
        </View>
        <View className={'items-center gap-2'}>
          <Text className={'text-muted-foreground text-center'}>
            This will only take a moment. We&#39;re preparing everything for you.
          </Text>
        </View>
      </View>
    </BaseBottomSheetModal>
  );
});

LoadingModal.displayName = 'LoadingModal';

export default LoadingModal;
