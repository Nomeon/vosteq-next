import type { Metadata } from "next";
import { WhitepaperForm } from "./whitepaper-form";

const title = "Op weg naar de autonome fabriek";
const description = "Een praktisch stappenplan in zeven stappen voor bedrijven in de verspanende industrie.";

export const metadata: Metadata = {
  title: `${title} | Vosteq`,
  description,
};

export default function WhitepaperPage() {
  return (
    <div className="container py-8 lg:py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 lg:gap-12">
        <div className="flex max-w-[60ch] flex-col gap-4">
          <p className="font-aktiv-grotesk-extended font-semibold text-paars">
            Whitepaper voor de verspanende industrie
          </p>
          <h1 className="text-paars">{title}</h1>
          <p className="font-aktiv-grotesk-extended text-lg text-diepgrijs">
            Hoe verbind je bestaande machines, systemen en werkprocessen zodat je met dezelfde mensen meer kunt produceren?
            Dit stappenplan helpt je in zeven stappen te bepalen waar je kunt beginnen en hoe je verder opschaalt.
          </p>
        </div>
        <section aria-labelledby="whitepaper-download" className="border border-donkergroen p-8 xl:p-16">
          <h2 id="whitepaper-download" className="mb-4 text-center text-2xl text-paars lg:text-2xl">
            Download de whitepaper
          </h2>
          <WhitepaperForm />
        </section>
      </div>
    </div>
  );
}
