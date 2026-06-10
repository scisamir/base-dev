import { ConnectWallet } from "@/app/components/ConnectWallet";
import { CounterDisplay } from "@/app/components/CounterDisplay";
import { BatchIncrement } from "@/app/components/BatchIncrement";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-3xl font-bold">Onchain Tally</h1>
      <ConnectWallet />
      <CounterDisplay />
      <BatchIncrement />
    </main>
  );
}
