"use client";
import { useAccount } from "wagmi";
import { ConnectKitButton } from "connectkit";
import FlappyBird from "@/components/FlappyBird"; // Adjust path as needed

export default function Page() {
  const { isConnected } = useAccount();

  return (
    <main>
      <ConnectKitButton />
      {isConnected ? (
        <FlappyBird />
      ) : (
        <div>Please connect your wallet to play Flappy Bird!</div>
      )}
    </main>
  );
}