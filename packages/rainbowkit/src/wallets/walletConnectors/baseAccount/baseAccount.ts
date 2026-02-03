import { type CreateConnectorFn, createConnector } from 'wagmi';
import {
  type BaseAccountParameters,
  baseAccount as baseAccountConnector,
} from 'wagmi/connectors';
import type { Wallet, WalletDetailsParams } from '../../Wallet';

export interface BaseAccountOptions {
  appName: string;
  appIcon?: string;
  /**
   * Wallet connection preference.
   * - 'all': Support both EOA and Smart Wallet (default)
   * - 'smartWalletOnly': Only allow Smart Wallet connections
   * - 'eoaOnly': Only allow EOA wallet connections
   *
   * Can also be an object with additional options like `keysUrl`.
   */
  preference?: BaseAccountParameters['preference'];
}

export const baseAccount = ({
  appName,
  appIcon,
  preference,
}: BaseAccountOptions): Wallet => {
  return {
    id: 'baseAccount',
    name: 'Base Account',
    shortName: 'Base Account',
    rdns: 'app.base.account',
    iconUrl: async () => (await import('./baseAccount.svg')).default,
    iconAccent: '#0000FF',
    iconBackground: '#0000FF',
    // a popup will appear prompting the user to connect or create a wallet via passkey.
    installed: true,
    createConnector: (walletDetails: WalletDetailsParams) => {
      const preferenceConfig =
        typeof preference === 'string'
          ? { options: preference, telemetry: false }
          : { telemetry: false, ...preference };

      const connector: CreateConnectorFn = baseAccountConnector({
        appName,
        appLogoUrl: appIcon,
        preference: preferenceConfig,
      });

      return createConnector((config) => ({
        ...connector(config),
        ...walletDetails,
      }));
    },
  };
};
