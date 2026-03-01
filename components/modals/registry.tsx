import { createRef } from 'react';
import type { AccountModalHandle } from '@/components/modals/account';
import type { LoadingModalHandle } from '@/components/modals/loading';

export const modalRefs = {
  account: createRef<AccountModalHandle>(),
  loading: createRef<LoadingModalHandle>(),
};
