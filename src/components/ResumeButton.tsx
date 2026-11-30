import { useEffect, useRef, useState } from "react";
import { DownloadIcon } from "./Icons";

function timestampedFilename() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "00";
  return `Vaibhav Kasaudhan - ${get("year")}-${get("month")}-${get("day")} ${get("hour")}-${get("minute")}-${get("second")}.pdf`;
}

function saveBlob(url: string, filename: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function ResumeButton({ className = "btn btn-primary" }: { className?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [filename, setFilename] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!previewUrl) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewUrl("");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      // Keep the object URL alive briefly so the PDF viewer can finish loading.
      window.setTimeout(() => URL.revokeObjectURL(previewUrl), 60_000);
    };
  }, [previewUrl]);

  const onClick = async () => {
    setBusy(true);
    setError("");
    try {
      const { createResumePdf } = await import("../lib/resumePdf");
      const blob = await createResumePdf();
      const url = URL.createObjectURL(blob);
      const name = timestampedFilename();
      setFilename(name);
      setPreviewUrl(url);
      // One click now both downloads the PDF and opens its in-page preview.
      saveBlob(url, name);
    } catch (err) {
      console.error("Resume PDF generation failed:", err);
      setError(err instanceof Error ? err.message : "The PDF could not be generated. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <span className="inline-flex flex-col items-start gap-1">
        <button type="button" onClick={onClick} disabled={busy} className={className} aria-busy={busy}>
          <DownloadIcon width={18} height={18} />
          {busy ? "Preparing your PDF…" : "Preview & Download"}
        </button>
        {error && <span role="alert" className="max-w-xs text-left text-xs font-medium text-coral">{error}</span>}
      </span>

      {previewUrl && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#101522]/75 p-2 backdrop-blur-sm sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreviewUrl("");
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            className="flex h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border-2 border-ink bg-bg shadow-2xl sm:h-[90dvh]"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 bg-card px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-coral">A fresh copy · generated just now</p>
                <h2 id="resume-preview-title" className="truncate font-display text-lg font-extrabold sm:text-xl">Vaibhav's Resume</h2>
                <p className="max-w-[70vw] truncate text-xs text-muted">{filename}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn btn-primary !px-4 !py-2" onClick={() => saveBlob(previewUrl, filename)}>
                  <DownloadIcon width={16} height={16} /> Save PDF
                </button>
                <a className="btn btn-ghost !px-4 !py-2" href={previewUrl} target="_blank" rel="noreferrer">Open PDF</a>
                <button ref={closeRef} type="button" className="sticker grid h-10 w-10 place-items-center !rounded-full !shadow-none" onClick={() => setPreviewUrl("")} aria-label="Close resume preview">×</button>
              </div>
            </header>
            <div className="relative min-h-0 flex-1 bg-[#e9e7e2] p-2 sm:p-5">
              <div className="mx-auto h-full max-w-4xl overflow-hidden rounded-md bg-white shadow-xl">
                <iframe title="Resume PDF preview" src={previewUrl} className="h-full min-h-0 w-full border-0" />
              </div>
            </div>
            <footer className="flex items-center justify-between gap-3 bg-card px-4 py-2 text-[11px] text-muted sm:px-6">
              <span>Single-page A4 · selectable text · ATS-friendly</span>
              <span className="hidden sm:inline">Updated from the portfolio data</span>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
