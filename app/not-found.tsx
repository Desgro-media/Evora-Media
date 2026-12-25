import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main data-nav="dark" className="flex min-h-dvh flex-col items-start justify-between bg-ink px-side py-10 text-white">
      <p className="t-ui">[ Error 404 ]</p>
      <h1 className="display t-title">Out of frame<span className="stop" aria-hidden /></h1>
      <div className="flex w-full flex-wrap items-end justify-between gap-8">
        <p className="max-w-sm">This page does not exist or has moved. The home page still has everything.</p>
        <Button href="/">Back to home</Button>
      </div>
    </main>
  );
}
