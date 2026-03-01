import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Mail, Wallet } from 'lucide-react-native';
import { useTheme } from '@/hooks/use-theme';
import { CopyButton } from '@/components/copy-button';
import { shortenId } from '@outofgas/utils';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import BaseBottomSheetModal from '@/components/modals/base-bottom-sheet-modal';

interface Props {
  onChange?: (index: number, position: number, type: any) => void;
}

export type AccountModalHandle = {
  present: (params: { version: number }) => void;
};

const AccountModal = forwardRef<AccountModalHandle, Props>(({ onChange }, ref) => {
  const { logout, address, email } = useAuth();
  const { colors } = useTheme();
  const [version, setVersion] = useState();
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const handleClose = useCallback(() => (ref as React.RefObject<BottomSheetModal>)?.current?.close(), [ref]);

  useImperativeHandle(ref, () => ({
    present: ({ version: number }) => {
      setVersion(version);
      bottomSheetRef.current?.present();
    },
  }));

  return (
    <BaseBottomSheetModal ref={bottomSheetRef} title={'Account'}>
      <View className={'gap-2 py-4 px-5 rounded-lg bg-muted w-full mb-12'}>
        {email && (
          <View className={'flex flex-row gap-4 items-center w-full'}>
            <Mail size={32} color={colors.foreground} />
            <View className="flex-1">
              <Text className={'text-foreground/40 text-xs font-bold tracking-wider mb-0.5'}>Email</Text>
              <Text className={'text-sm font-semibold'}>{email}</Text>
            </View>
            <CopyButton text={email} size={20} />
          </View>
        )}
        <View className={'flex flex-row gap-4 items-center w-full'}>
          <Wallet size={32} color={colors.foreground} />
          <View className="flex-1">
            <Text className={'text-foreground/40 text-xs font-bold tracking-wider mb-0.5'}>Wallet address</Text>
            <Text className={'text-sm font-semibold'}>{shortenId(address)}</Text>
          </View>
          <CopyButton text={address ?? ''} size={20} />
        </View>
      </View>
      <Button
        size={'lg'}
        className={'w-full mt-auto'}
        onPress={async () => {
          handleClose();
          await logout();
        }}
      >
        <Text>Logout</Text>
      </Button>
    </BaseBottomSheetModal>
  );
});

AccountModal.displayName = 'AccountModal';

export default AccountModal;
