import { PrivyConfig } from '@privy-io/expo';

export const privyConfig: PrivyConfig = {
  embedded: {
    ethereum: {
      createOnLogin: 'users-without-wallets',
    },
  },
};
