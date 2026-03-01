import { usePrivy } from '@privy-io/expo';
import { useSmartWallets } from '@privy-io/expo/smart-wallets';

export const useAuth = () => {
  const { user, isReady, logout } = usePrivy();
  const smartWallet = user?.linked_accounts.find((account) => account.type === 'smart_wallet');
  const { client } = useSmartWallets();

  const gmail = user?.linked_accounts.find((account) => account.type === 'google_oauth')?.email;
  const email = user?.linked_accounts.find((account) => account.type === 'email')?.address;

  return {
    address: smartWallet?.address,
    smartClient: client,
    user,
    email: gmail || email,
    isReady,
    logout,
    authenticated: !!user && !!smartWallet,
  };
};
