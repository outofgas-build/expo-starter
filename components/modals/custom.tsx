import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { BottomSheetModal, BottomSheetProps } from '@gorhom/bottom-sheet';
import BaseBottomSheetModal from '@/components/modals/base-bottom-sheet-modal';

type CustomModalProps = {
  title?: string;
  showClose?: boolean;
  snapPoints?: BottomSheetProps['snapPoints'];
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  enableBackdropDismiss?: boolean;
};

export type CustomModalHandle = {
  present: (params: {
    content: React.ReactNode;
    title?: string;
    showClose?: boolean;
    snapPoints?: BottomSheetProps['snapPoints'];
    enableDynamicSizing?: boolean;
    enablePanDownToClose?: boolean;
    enableBackdropDismiss?: boolean;
  }) => void;
  dismiss: () => void;
  close: () => void;
};

const CustomModal = forwardRef<CustomModalHandle, CustomModalProps>(
  (
    {
      title = '',
      showClose = true,
      snapPoints = ['50%'],
      enableDynamicSizing = false,
      enablePanDownToClose = true,
      enableBackdropDismiss = true,
    },
    ref,
  ) => {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const [modalTitle, setModalTitle] = useState(title);
    const [modalContent, setModalContent] = useState<React.ReactNode>(null);
    const [isShowClose, setIsShowClose] = useState(showClose);
    const [modalSnapPoints, setModalSnapPoints] = useState<BottomSheetProps['snapPoints']>(snapPoints);
    const [isDynamicSizing, setIsDynamicSizing] = useState(enableDynamicSizing);
    const [canPanDownToClose, setCanPanDownToClose] = useState(enablePanDownToClose);
    const [canBackdropDismiss, setCanBackdropDismiss] = useState(enableBackdropDismiss);

    useImperativeHandle(ref, () => ({
      present: (params) => {
        setModalTitle(params.title ?? title);
        setModalContent(params.content);
        setIsShowClose(params.showClose ?? showClose);
        setModalSnapPoints(params.snapPoints ?? snapPoints);
        setIsDynamicSizing(params.enableDynamicSizing ?? enableDynamicSizing);
        setCanPanDownToClose(params.enablePanDownToClose ?? enablePanDownToClose);
        setCanBackdropDismiss(params.enableBackdropDismiss ?? enableBackdropDismiss);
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
        showClose={isShowClose}
        snapPoints={modalSnapPoints}
        enableDynamicSizing={isDynamicSizing}
        enablePanDownToClose={canPanDownToClose}
        enableBackdropDismiss={canBackdropDismiss}
      >
        {modalContent}
      </BaseBottomSheetModal>
    );
  },
);

CustomModal.displayName = 'CustomModal';

export default CustomModal;
