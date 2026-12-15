export type TransferPortfolioProps = {
  onTransferred: () => void;
  revision: number;
  transferAction: (body: string) => Promise<{ ok: true } | { error: string }>;
};
