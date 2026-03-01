import React from 'react';
import { modalRefs } from '@/components/modals/registry';
import LoadingModal from '@/components/modals/loading';
import AccountModal from '@/components/modals/account';
import CustomModal from '@/components/modals/custom';

export function ModalProvider() {
  return (
    <>
      <AccountModal ref={modalRefs.account} />
      <LoadingModal ref={modalRefs.loading} />
      <CustomModal ref={modalRefs.custom} />
    </>
  );
}
