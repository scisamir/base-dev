"use client";

import { useEffect } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
  useAccount,
  useSwitchChain,
} from "wagmi";
import { readContractQueryOptions } from "wagmi/query";
import { useQueryClient } from "@tanstack/react-query";
import { baseSepolia } from "wagmi/chains";
import { config } from "@/config/wagmi";
import { COUNTER_ADDRESS, counterAbi } from "@/config/counter";

function getCounterQueryKey() {
  return readContractQueryOptions(config, {
    address: COUNTER_ADDRESS,
    abi: counterAbi,
    functionName: "number",
    chainId: baseSepolia.id,
  }).queryKey;
}

export function BatchIncrement() {
  const { isConnected } = useAccount();

  if (!isConnected) return <p>Connect your wallet first.</p>;

  return <SequentialFlow />;
}

function SequentialFlow() {
  const { chainId } = useAccount();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const { data: hash, error, isPending, writeContract } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
    chainId: baseSepolia.id,
  });
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isSuccess) {
      queryClient.invalidateQueries({ queryKey: getCounterQueryKey() });
    }
  }, [isSuccess, queryClient]);

  if (chainId !== baseSepolia.id) {
    return (
      <button onClick={() => switchChain({ chainId: baseSepolia.id })}>
        {isSwitching ? "Switching..." : "Switch to Base Sepolia"}
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={() =>
          writeContract({
            address: COUNTER_ADDRESS,
            abi: counterAbi,
            functionName: "increment",
            chainId: baseSepolia.id,
          })
        }
        disabled={isPending || isConfirming}
      >
        {isPending
          ? "Confirm in Wallet..."
          : isConfirming
            ? "Confirming..."
            : "Increment"}
      </button>
      {isSuccess && <p>Confirmed!</p>}
      {error && <p>{error.message}</p>}
      {hash && (
        <a href={`https://sepolia.basescan.org/tx/${hash}`} target="_blank">
          View on Basescan
        </a>
      )}
    </div>
  );
}
