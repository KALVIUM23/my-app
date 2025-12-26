import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      HOME ON THE WAY
      <Button className="ml-4">Get Started</Button>
    </div>
  );
}
