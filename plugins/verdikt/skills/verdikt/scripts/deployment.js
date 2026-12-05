// Verdikt's current deployment. SKILL.md states the same values in prose,
// and plugin.test.js fails when the two disagree. Source of truth:
// https://github.com/verdikthq/core/blob/main/deployments/base-mainnet.json
export const DEPLOYMENT = Object.freeze({
  network: 'Base',
  caip2: 'eip155:8453',
  chainId: 8453,
  rpcUrl: 'https://mainnet.base.org',
  explorer: 'https://basescan.org',
  registry: '0xda3fa43dbac79cbcb7ffa78bcb870e39e98b469c',
  vault: '0x186facdd59f9e1729656370261d13ff5f197ad88',
  usdc: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
  refundThreshold: '1000000',
  deployBlock: 57300801,
  discoveryUrl: 'https://verdikt.bond'
});
