"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { whitepaperFilename, whitepaperFieldLimit } from "./whitepaper";

export function WhitepaperForm() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string>();
  const canDownload = Boolean(fullName.trim() && companyName.trim());

  useEffect(() => {
    if (downloadUrl) {
      return () => URL.revokeObjectURL(downloadUrl);
    }
  }, [downloadUrl]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canDownload || isDownloading) return;

    const website = new FormData(event.currentTarget).get("website");
    setIsDownloading(true);
    setError("");

    try {
      const response = await fetch("/api/whitepaper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, companyName, website }),
      });

      if (!response.ok || response.headers.get("Content-Type") !== "application/pdf") {
        setError("De download is niet gelukt. Controleer je gegevens en probeer het opnieuw.");
        return;
      }

      const url = URL.createObjectURL(await response.blob());
      setDownloadUrl(url);

      const link = document.createElement("a");
      link.href = url;
      link.download = whitepaperFilename;
      document.body.append(link);
      link.click();
      link.remove();
    } catch {
      setError("De download is niet gelukt. Probeer het opnieuw.");
    } finally {
      setIsDownloading(false);
    }
  }

  if (downloadUrl) {
    return (
      <div className="space-y-3 text-center text-paars">
        <p role="status">Bedankt! Je download is gestart.</p>
        <a href={downloadUrl} download={whitepaperFilename} className="font-medium text-paars underline">
          Download de PDF opnieuw
        </a>
      </div>
    );
  }

  return (
    <form action="/api/whitepaper" method="post" onSubmit={handleSubmit} className="flex flex-col gap-8">
      <p className="text-center font-aktiv-grotesk-extended text-paars">
        Vul je naam en bedrijfsnaam in om de PDF te downloaden. Vosteq ontvangt deze gegevens om de download te registreren.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="whitepaper-full-name" className="font-aktiv-grotesk-extended text-paars">Volledige naam</label>
          <Input
            id="whitepaper-full-name"
            name="fullName"
            autoComplete="name"
            required
            maxLength={whitepaperFieldLimit}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className="focus-visible:border-paars focus-visible:ring-1 focus-visible:ring-paars"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="whitepaper-company" className="font-aktiv-grotesk-extended text-paars">Bedrijfsnaam</label>
          <Input
            id="whitepaper-company"
            name="companyName"
            autoComplete="organization"
            required
            maxLength={whitepaperFieldLimit}
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            className="focus-visible:border-paars focus-visible:ring-1 focus-visible:ring-paars"
          />
        </div>
      </div>
      {/* Bots that fill every field will submit a value here. */}
      <div hidden>
        <label htmlFor="whitepaper-website">Website</label>
        <input id="whitepaper-website" name="website" autoComplete="off" tabIndex={-1} />
      </div>
      <button
        type="submit"
        disabled={!canDownload || isDownloading}
        className="btn-solid w-fit focus-visible:ring-2 focus-visible:ring-paars focus-visible:ring-offset-2 disabled:cursor-not-allowed"
      >
        {isDownloading ? "Download voorbereiden…" : "Download whitepaper"}
      </button>
      {error && <p role="alert" className="text-destructive">{error}</p>}
    </form>
  );
}
