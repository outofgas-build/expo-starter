import { createRef } from 'react';
import type { AccountModalHandle } from '@/components/modals/account';
import type { CustomModalHandle } from '@/components/modals/custom';
import type { LoadingModalHandle } from '@/components/modals/loading';

export const modalRefs = {
  account: createRef<AccountModalHandle>(),
  loading: createRef<LoadingModalHandle>(),
  custom: createRef<CustomModalHandle>(),
};
