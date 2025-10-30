import { ethers } from 'ethers';
import dotenv from 'dotenv';
dotenv.config();

// ABI provided by the user (contract exposes setCredential(string) and some getters/events)
const contractAbi = [
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: 'string', name: 'credential', type: 'string' },
      { indexed: true, internalType: 'uint256', name: 'blockNumber', type: 'uint256' },
      { indexed: false, internalType: 'uint256', name: 'timestamp', type: 'uint256' }
    ],
    name: 'CredentialUpdated',
    type: 'event'
  },
  {
    inputs: [{ internalType: 'string', name: 'newCredential', type: 'string' }],
    name: 'setCredential',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    inputs: [],
    name: 'getCredentialWithBlockInfo',
    outputs: [
      { internalType: 'string', name: 'credential', type: 'string' },
      { internalType: 'uint256', name: 'blockNumber', type: 'uint256' },
      { internalType: 'uint256', name: 'timestamp', type: 'uint256' }
    ],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'getCurrentBlockInfo',
    outputs: [
      { internalType: 'uint256', name: 'currentBlock', type: 'uint256' },
      { internalType: 'uint256', name: 'currentTimestamp', type: 'uint256' }
    ],
    stateMutability: 'view',
    type: 'function'
  }
];

/**
 * Store a credential string on-chain by calling the contract's setCredential function.
 * Expects the following env vars to be set: RPC_URL, CONTRACT_ADDRESS, ETH_PRIVATE_KEY
 *
 * Returns an object with txHash and receipt on success.
 */
export async function storeCredentialOnChain(
  credential: string
): Promise<{ txHash?: string; receipt?: any; error?: string }> {
  const rpcUrl = process.env.RPC_URL;
  const contractAddress = process.env.CREDENTIAL_CONTRACT_ADDRESS;
  const privateKey = process.env.ETH_PRIVATE_KEY;

  if (!rpcUrl || !contractAddress) {
    return { error: 'RPC_URL or CONTRACT_ADDRESS not set in environment' };
  }

  if (!privateKey) {
    return { error: 'ETH_PRIVATE_KEY not set in environment; cannot send transaction' };
  }

  try {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const wallet = new ethers.Wallet(privateKey, provider);
    const contract = new ethers.Contract(contractAddress, contractAbi, wallet);

    // call setCredential with the plain string (contract accepts string). If you prefer hashing,
    // change to a bytes32 or keccak256 hash before sending.
    const tx = await contract.setCredential(credential);
    const receipt = await tx.wait(1);

    return { txHash: tx.hash, receipt };
  } catch (err: any) {
    return { error: err?.message ?? String(err) };
  }
}

export async function readCredentialOnChain(): Promise<
  | { credential?: string; blockNumber?: string; timestamp?: string }
  | { error: string }
> {
  const rpcUrl = process.env.RPC_URL;
  const contractAddress = process.env.CONTRACT_ADDRESS;

  if (!rpcUrl || !contractAddress) {
    return { error: 'RPC_URL or CONTRACT_ADDRESS not set in environment' };
  }

  try {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const contract = new ethers.Contract(contractAddress, contractAbi, provider);
    const res = await contract.getCredentialWithBlockInfo();
    // returns [credential, blockNumber, timestamp]
    return {
      credential: res[0],
      blockNumber: String(res[1]),
      timestamp: String(res[2])
    };
  } catch (err: any) {
    return { error: err?.message ?? String(err) };
  }
}
