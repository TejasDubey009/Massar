import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
        <Compass size={30} />
      </span>
      <h1 className="mt-5 font-display text-4xl font-extrabold text-ink">Off the path</h1>
      <p className="mt-2 max-w-md text-ink-muted">
        We couldn't find that page. Let's get you back to somewhere useful.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button to="/">Back home</Button>
        <Button to="/universities" variant="outline">
          Browse universities
        </Button>
      </div>
    </div>
  );
}
