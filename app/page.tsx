import { Hero } from "@/components/sections/Hero";
import { ScamTypesGrid } from "@/components/sections/ScamTypesGrid";
import { AlertList } from "@/components/sections/AlertList";

export default function Home() {
  return (
    <>
      <Hero />
      <ScamTypesGrid />
      <AlertList />
    </>
  );
}
