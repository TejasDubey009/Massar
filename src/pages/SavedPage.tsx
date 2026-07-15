import { Heart } from "lucide-react";
import { useSaved } from "@/context/SavedContext";
import { universities } from "@/data/universities";
import { schools } from "@/data/schools";
import { programs } from "@/data/programs";
import { perks } from "@/data/perks";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { SchoolCard } from "@/components/shared/SchoolCard";
import { ProgramCard } from "@/components/shared/ProgramCard";
import { PerkCard } from "@/components/shared/PerkCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function SavedPage() {
  const saved = useSaved();
  const set = new Set(saved.ids);

  const savedUnis = universities.filter((u) => set.has(u.id));
  const savedSchools = schools.filter((s) => set.has(s.id));
  const savedPrograms = programs.filter((p) => set.has(p.id));
  const savedPerks = perks.filter((p) => set.has(p.id));

  const total = savedUnis.length + savedSchools.length + savedPrograms.length + savedPerks.length;

  return (
    <div>
      <div className="mesh-hero border-b border-sand-200">
        <div className="container-page py-12">
          <div className="text-sm font-semibold uppercase tracking-wide text-brand-600">Your list</div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">Saved for later</h1>
          <p className="mt-2 max-w-2xl text-ink-soft">
            {total > 0
              ? `You've saved ${total} item${total === 1 ? "" : "s"}. They're stored on this device.`
              : "Tap the heart on anything to build your shortlist."}
          </p>
        </div>
      </div>

      <div className="container-page py-10">
        {total === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-sand-300 bg-white p-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-500">
              <Heart size={26} />
            </span>
            <h2 className="mt-4 text-lg font-bold text-ink">Nothing saved yet</h2>
            <p className="mt-1 text-ink-muted">Start exploring and save the ones that catch your eye.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Button to="/universities" variant="outline">
                Universities
              </Button>
              <Button to="/programs" variant="outline">
                Programs
              </Button>
              <Button to="/perks" variant="outline">
                Perks
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-14">
            {savedUnis.length > 0 && (
              <section>
                <SectionHeading eyebrow="Universities" title={`${savedUnis.length} saved`} />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {savedUnis.map((u) => (
                    <UniversityCard key={u.id} u={u} />
                  ))}
                </div>
              </section>
            )}
            {savedSchools.length > 0 && (
              <section>
                <SectionHeading eyebrow="Schools" title={`${savedSchools.length} saved`} />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {savedSchools.map((s) => (
                    <SchoolCard key={s.id} s={s} />
                  ))}
                </div>
              </section>
            )}
            {savedPrograms.length > 0 && (
              <section>
                <SectionHeading eyebrow="Programs & Hackathons" title={`${savedPrograms.length} saved`} />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {savedPrograms.map((p) => (
                    <ProgramCard key={p.id} p={p} />
                  ))}
                </div>
              </section>
            )}
            {savedPerks.length > 0 && (
              <section>
                <SectionHeading eyebrow="Student Perks" title={`${savedPerks.length} saved`} />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {savedPerks.map((p) => (
                    <PerkCard key={p.id} p={p} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
