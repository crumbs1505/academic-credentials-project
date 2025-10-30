/**
 * Local blockchain simulator — a tiny in-memory contract simulator for development and testing.
 *
 * It exposes functions similar to the on-chain contract in your ABI:
 *  - setCredential(newCredential: string)
 *  - getCredentialWithBlockInfo()
 *  - getCurrentBlockInfo()
 *
 * These functions simulate a transaction by returning a mock tx/hash and storing the value
 * in-memory along with a simulated block number and timestamp.
 */

let simulatedStorage: { credential: string | null; blockNumber: number; timestamp: number } = {
  credential: null,
  blockNumber: 0,
  timestamp: 0
};

let simulatedBlock = 1000;

function nextBlock() {
  simulatedBlock += 1;
  return simulatedBlock;
}

export async function setCredential(newCredential: string): Promise<{ txHash: string; receipt: any }>{
  // simulate async network latency
  await new Promise((r) => setTimeout(r, 100));

  const blockNum = nextBlock();
  const ts = Math.floor(Date.now() / 1000);
  simulatedStorage = { credential: newCredential, blockNumber: blockNum, timestamp: ts };

  const fakeTxHash = '0x' + Math.floor(Math.random() * 1e16).toString(16).padStart(64, '0');
  const receipt = {
    transactionHash: fakeTxHash,
    blockNumber: blockNum,
    timestamp: ts,
    status: 1
  };

  return { txHash: fakeTxHash, receipt };
}

export async function getCredentialWithBlockInfo(): Promise<{ credential: string | null; blockNumber: number; timestamp: number }> {
  await new Promise((r) => setTimeout(r, 20));
  return simulatedStorage;
}

export async function getCurrentBlockInfo(): Promise<{ currentBlock: number; currentTimestamp: number }> {
  await new Promise((r) => setTimeout(r, 5));
  return { currentBlock: simulatedBlock, currentTimestamp: Math.floor(Date.now() / 1000) };
}

// small helper to reset simulator state (useful in tests)
export function resetSimulator() {
  simulatedStorage = { credential: null, blockNumber: 0, timestamp: 0 };
  simulatedBlock = 1000;
}
