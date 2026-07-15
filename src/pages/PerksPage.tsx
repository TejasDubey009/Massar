import { useMemo, useState } from "react";
import { BadgeCheck, IdCard, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Chip } from "@/components/shared/FilterGroup";
import { PerkCard } from "@/components/shared/PerkCard";
import { StudentIDCard } from "@/components/shared/StudentIDCard";
import { RewardsTierBar } from "@/components/shared/RewardsTierBar";
import { GoldenVisaWidget } from "@/components/shared/GoldenVisaWidget";
import { perks, perkCategories } from "@/data/perks";
import { useLang } from "@/context/LanguageContext";

const regions = ["UAE", "Global"] as const;

export default function PerksPage() {
  const { t, isRTL } = useLang();
  const [category, setCategory] = useState<(typeof perkCategories)[number] | "all">("all");
  const [region, setRegion] = useState<(typeof regions)[number] | "all">("all");

  const results = useMemo(
    () =>
      perks.filter((p) => {
        if (category !== "all" && p.category !== category) return false;
        if (region !== "all" && p.region !== region) return false;
        return true;
      }),
    [category, region]
  );

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      {/* Premium navy hero section */}
      <div className="navy-hero arabesque-bg relative overflow-hidden py-16">
        <div className="container-page relative z-10">
          <div className="flex flex-col items-center gap-3 text-center mb-10">
            <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
              {t("studentID")}
            </span>
            <h1 className="shimmer-text text-3xl font-black md:text-4xl">
              Your Premium Student Hub
            </h1>
            <p className="max-w-lg text-sm text-white/60 leading-relaxed">
              Unlock lifestyle benefits, track your Golden Visa eligibility, and carry your student identity everywhere.
            </p>
          </div>

          {/* ID Card + Rewards side by side */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            <div className="flex justify-center md:justify-end">
              <StudentIDCard name="Ahmad Al Mansoori" university="Khalifa University" studentId="KU-2024-7731" />
            </div>
            <div className="lg:col-span-2 flex flex-col gap-4 justify-center">
              <RewardsTierBar />
              <GoldenVisaWidget />
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        {/* Verification explainer */}
        <div className="mb-8 grid gap-3 rounded-2xl border border-sand-200 bg-white p-5 sm:grid-cols-3">
          <Explainer
            icon={<Mail size={18} />}
            title="Your school email"
            body="A .edu or school-issued email unlocks most software, cloud and learning perks instantly."
          />
          <Explainer
            icon={<IdCard size={18} />}
            title="Student ID / ISIC"
            body="A physical or ISIC card proves status for transport, travel and in-store discounts."
          />
          <Explainer
            icon={<ShieldCheck size={18} />}
            title="UNiDAYS / Student Beans"
            body="Free verification services that confirm you're a student to hundreds of brands."
          />
        </div>

        <div className="mb-4">
          <div className="mb-2 text-sm font-bold text-ink">Category</div>
          <div className="flex flex-wrap gap-2">
            <Chip active={category === "all"} onClick={() => setCategory("all")} label="All" />
            {perkCategories.map((c) => (
              <Chip key={c} active={category === c} onClick={() => setCategory(c)} label={c} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 text-sm font-bold text-ink">Region</div>
          <div className="flex flex-wrap gap-2">
            <Chip active={region === "all"} onClick={() => setRegion("all")} label="All" />
            {regions.map((r) => (
              <Chip key={r} active={region === r} onClick={() => setRegion(r)} label={r === "UAE" ? "🇦🇪 UAE" : "🌍 Global"} />
            ))}
          </div>
        </div>

        <p className="mb-4 text-sm text-ink-muted">
          <span className="font-bold text-ink">{results.length}</span> perk{results.length === 1 ? "" : "s"}
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <PerkCard key={p.id} p={p} />
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-ink-muted">
          <BadgeCheck size={15} className="text-brand-600" />
          Offers change often — always confirm current terms on the provider's official student page.
        </p>
      </div>
    </div>
  );
}

function Explainer({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div>
        <h4 className="font-bold text-ink">{title}</h4>
        <p className="mt-0.5 text-sm text-ink-muted">{body}</p>
      </div>
    </div>
  );
}
