import React from 'react';
import { modalRefs } from '@/components/modals/registry';
import LoadingModal from '@/components/modals/loading';
import AccountModal from '@/components/modals/account';

export function ModalProvider() {
  return (
    <>
      <AccountModal ref={modalRefs.account} />
      <LoadingModal ref={modalRefs.loading} />
    </>
  );
}
