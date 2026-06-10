export const COUNTER_ADDRESS = "0x55e0b52e8810dC69dBD09F0140D1a6D273D988cA";

export const counterAbi = [
  {
    type: "function",
    name: "number",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "increment",
    inputs: [],
    outputs: [],
    stateMutability: "nonpayable",
  },
] as const;
