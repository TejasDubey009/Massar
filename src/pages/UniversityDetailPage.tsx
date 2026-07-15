import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Building2,
  CalendarClock,
  Check,
  FileText,
  GitCompareArrows,
  GraduationCap,
  Globe2,
  Languages,
  MapPin,
  Percent,
  BookOpen,
  ExternalLink,
  Sparkles,
  Users,
  Wallet,
  HelpCircle,
  Link2,
} from "lucide-react";
import { universities } from "@/data/universities";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { SaveButton } from "@/components/shared/SaveButton";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useCompare } from "@/context/CompareContext";
import { aed, compact } from "@/lib/utils";
import { Grade } from "@/components/ui/Grade";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  "Overview",
  "Academics",
  "Majors",
  "Cost",
  "Admissions",
  "Campus Life",
  "Students",
  "After College",
  "Rankings",
  "Reviews"
];

const SIDEBAR_ITEMS = [
  { id: "report-card", label: "Report Card" },
  { id: "about", label: "About" },
  { id: "rankings", label: "Rankings" },
  { id: "admissions", label: "Admissions & Acceptance" },
  { id: "cost", label: "Cost & Tuition" },
  { id: "academics", label: "Academics" },
  { id: "majors", label: "Majors" },
];

export default function UniversityDetailPage() {
  const { slug } = useParams();
  const u = universities.find((x) => x.slug === slug);
  const compare = useCompare();
  
  const [activeTab, setActiveTab] = useState("Overview");

  if (!u) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">University not found</h1>
        <Button to="/universities" className="mt-4">
          Back to universities
        </Button>
      </div>
    );
  }

  const inCompare = compare.has(u.id);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
      {/* Top Navigation */}
      <div className="sticky top-16 z-30 bg-white border-b border-sand-200 shadow-sm hidden md:block">
        <div className="container-page flex items-center overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === item ? "border-brand-600 text-brand-700" : "border-transparent text-ink-soft hover:text-ink hover:border-sand-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Cover */}
      <div
        className="relative h-48 sm:h-64"
        style={{ backgroundImage: `linear-gradient(120deg, ${u.gradient[0]}, ${u.gradient[1]})` }}
      >
        <div className="container-page relative flex h-full items-start pt-5">
          <Link
            to="/universities"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium text-ink shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft size={16} /> All universities
          </Link>
        </div>
      </div>

      <div className="container-page pb-20">
        {/* Header card */}
        <div className="-mt-16 rounded-2xl border border-sand-200 bg-white p-6 shadow-lift relative z-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <GradientAvatar name={u.shortName} gradient={u.gradient} size="xl" className="ring-4 ring-white" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="brand">{u.type}</Badge>
                <Badge tone="neutral">COLLEGE</Badge>
                {u.qsRank && <Badge tone="gold">QS #{u.qsRank} world</Badge>}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {u.name}
                </h1>
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white shadow-sm">
                  <Check size={14} strokeWidth={3} />
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
                {u.grades?.overall && (
                  <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-white text-[10px]">
                      {u.grades.overall}
                    </div>
                    Overall Grade
                  </span>
                )}
                <span>•</span>
                <span>4 Year</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} /> {u.city}, {u.country}
                </span>
                <span>•</span>
                <Rating value={u.rating} reviews={u.reviews} />
              </div>
              {u.rankings && u.rankings[0] && (
                <p className="mt-3 text-sm font-medium text-brand-700">
                  #{u.rankings[0].rank} in {u.rankings[0].title}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 sm:flex-col sm:items-stretch min-w-[140px]">
              <Button className="w-full">
                See my chances
              </Button>
              <div className="flex items-center gap-2 w-full">
                <SaveButton id={u.id} className="h-11 w-11 flex-shrink-0" />
                <Button
                  onClick={() => compare.toggle(u.id)}
                  variant={inCompare ? "primary" : "outline"}
                  disabled={!inCompare && compare.full}
                  className="flex-1"
                >
                  <GitCompareArrows size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Body Layout */}
        <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_1fr]">
          {/* Left Sidebar Nav */}
          <aside className="hidden lg:block">
            <div className="sticky top-36 space-y-1">
              <div className="font-bold text-brand-700 mb-3 px-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-600"></span>
                Overview
              </div>
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="w-full text-left px-3 py-2 text-sm text-ink-soft hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="space-y-6">
            
            {/* Report Card */}
            <div id="report-card" className="scroll-mt-40 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {u.grades?.overall && (
                    <div className="flex items-center gap-4">
                      <Grade grade={u.grades.overall} size="lg" />
                      <div>
                        <div className="flex items-center gap-1.5 font-bold text-ink">
                          Overall Grade <HelpCircle size={14} className="text-ink-muted" />
                        </div>
                        <a href="#" className="text-sm text-brand-600 hover:underline">view all grades</a>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-ink">
                      <Award size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-ink">
                        {u.acceptanceRate}%
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-ink-muted">
                        Acceptance Rate <HelpCircle size={14} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-ink">
                      <Wallet size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-ink">
                        {aed(u.tuitionFrom)} <a href="#" className="text-brand-600 text-xs font-normal hover:underline ml-1">Calculate your True Cost</a>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-ink-muted">
                        Net Price Per Year <HelpCircle size={14} />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-ink">
                      <Users size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-ink">
                        {compact(u.students)}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-ink-muted">
                        Total Undergrad Students <HelpCircle size={14} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-ink">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-ink">
                        {u.aboutInfo?.setting || u.campusSetting}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-ink-muted">
                        {u.city}, {u.country}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-brand-600">
                      <Globe2 size={20} />
                    </div>
                    <div>
                      <a href={`https://${u.website}`} target="_blank" rel="noreferrer" className="font-bold text-brand-700 hover:underline">
                        {u.website || `${u.slug}.edu`}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-sand-100 pt-6">
                <p className="text-ink-soft leading-relaxed text-sm">
                  {u.name} is an elite {u.type.toLowerCase()} university located in {u.city}, {u.country}. 
                  It is a large institution with an enrollment of {compact(u.students)} students. 
                  Admissions is competitive as the {u.shortName} acceptance rate is only {u.acceptanceRate}%. 
                  Popular majors include {u.topFields.slice(0, 3).join(", ")}. 
                  {u.shortName} graduates {u.employmentRate}% of its students into employment within 6 months.
                </p>
              </div>
            </div>

            {/* Overall Niche Grade */}
            {u.grades && (
              <div className="rounded-2xl border border-sand-200 bg-white shadow-sm overflow-hidden">
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="flex flex-col items-center justify-center text-center">
                    <Grade grade={u.grades.overall} size="lg" className="w-20 h-20 text-3xl" />
                    <h3 className="mt-4 font-bold text-ink text-lg">Overall Niche Grade</h3>
                    <div className="mt-1 text-xs text-ink-muted">How are grades calculated?</div>
                    <div className="text-xs text-ink-muted">Data Sources</div>
                  </div>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.academics} size="sm" />
                      <span className="text-sm font-medium">Academics</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.value} size="sm" />
                      <span className="text-sm font-medium">Value</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.diversity} size="sm" />
                      <span className="text-sm font-medium">Diversity</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.campus} size="sm" />
                      <span className="text-sm font-medium">Campus</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.athletics} size="sm" />
                      <span className="text-sm font-medium">Athletics</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Grade grade={u.grades.partyScene} size="sm" />
                      <span className="text-sm font-medium">Party Scene</span>
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 border-t border-sand-200 text-sm font-medium text-ink hover:bg-sand-50 transition-colors">
                  View Full Report Card
                </button>
              </div>
            )}

            {/* About */}
            <div id="about" className="scroll-mt-40 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-start gap-3">
                  <Globe2 size={18} className="text-brand-600 mt-1 shrink-0" />
                  <a href={`https://${u.website}`} target="_blank" rel="noreferrer" className="font-bold text-brand-700 hover:underline">
                    {u.website || `${u.slug}.edu`}
                  </a>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin size={18} className="text-ink-muted mt-1 shrink-0" />
                  <div className="text-sm font-medium text-ink uppercase tracking-wide leading-relaxed">
                    123 UNIVERSITY AVE<br />
                    {u.city.toUpperCase()}, {u.country.toUpperCase()} 00000
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-ink mb-3">About {u.shortName}...</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {u.aboutInfo?.acceptsCommonApp && <Badge tone="neutral">Common App Accepted</Badge>}
                  <Badge tone="neutral">{u.type}</Badge>
                  {u.aboutInfo?.researchUniversity && <Badge tone="neutral">Research College or University</Badge>}
                </div>
                
                {u.aboutInfo?.athleticDivision && (
                  <div className="mb-4">
                    <div className="text-xs text-ink-muted mb-1">Athletics Division</div>
                    <div className="font-bold text-sm text-ink">{u.aboutInfo.athleticDivision}</div>
                  </div>
                )}
                {u.aboutInfo?.athleticConference && (
                  <div className="mb-6">
                    <div className="text-xs text-ink-muted mb-1">Athletics Conference</div>
                    <div className="font-bold text-sm text-ink">{u.aboutInfo.athleticConference}</div>
                  </div>
                )}

                <div className="pt-4 border-t border-sand-100">
                  <button onClick={() => compare.toggle(u.id)} className="font-bold text-brand-700 hover:underline text-sm flex items-center gap-2">
                    <GitCompareArrows size={16} /> Compare to Other Colleges
                  </button>
                </div>
              </div>
            </div>

            {/* Rankings */}
            {u.rankings && u.rankings.length > 0 && (
              <div id="rankings" className="scroll-mt-40 rounded-2xl border border-brand-800 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-800 h-2 w-full"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-brand-800 mb-2">{u.name} Rankings</h2>
                      <p className="text-sm text-ink-soft max-w-md">
                        Niche rankings are based on rigorous analysis of key statistics from the U.S. Department of Education and millions of reviews.
                      </p>
                    </div>
                    <div className="hidden sm:flex flex-col items-center">
                      <div className="h-16 w-16 bg-brand-800 rounded-full flex items-center justify-center">
                        <Award size={32} className="text-gold-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {u.rankings.map((r, i) => (
                      <div key={i}>
                        <a href="#" className="text-brand-600 hover:underline text-sm font-medium line-clamp-2 mb-2">
                          {r.title}
                        </a>
                        <div className="text-lg font-bold text-ink">
                          #{r.rank} <span className="text-sm font-normal text-ink-muted">of {r.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <a href="#" className="text-brand-600 hover:underline text-sm font-medium flex items-center gap-1">
                      See All {u.name} Rankings <Link2 size={14} />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Admissions */}
            {u.admissionsInfo && (
              <div id="admissions" className="scroll-mt-40 rounded-2xl border border-sand-200 bg-white shadow-sm overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-brand-800 mb-8">Admissions & Acceptance</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <div className="mb-2 text-sm text-ink-muted flex items-center gap-1.5">
                        Application Deadline <HelpCircle size={14} />
                      </div>
                      <div className="text-3xl font-display font-bold text-ink mb-8">
                        {u.admissionsInfo.applicationDeadline}
                      </div>

                      <dl className="space-y-4 text-sm">
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">SAT Range</dt>
                          <dd className="font-medium text-ink">{u.admissionsInfo.satRange || "N/A"}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">ACT Range</dt>
                          <dd className="font-medium text-ink">{u.admissionsInfo.actRange || "N/A"}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">Application Fee</dt>
                          <dd className="font-medium text-ink">${u.admissionsInfo.applicationFee}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">SAT/ACT</dt>
                          <dd className="font-medium text-ink">{u.admissionsInfo.satActRequired}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">High School GPA</dt>
                          <dd className="font-medium text-ink">{u.admissionsInfo.hsGpa}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">Early Decision/Early Action</dt>
                          <dd className="font-medium text-ink">{u.admissionsInfo.earlyDecision ? "Yes" : "No"}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">Accepts Common App</dt>
                          <dd className="font-medium text-ink">{u.aboutInfo?.acceptsCommonApp ? "Yes" : "No"}</dd>
                        </div>
                        <div className="flex justify-between border-b border-sand-100 pb-2">
                          <dt className="text-ink-soft">Admissions Website</dt>
                          <dd>
                            <a href={`https://${u.admissionsInfo.admissionsWebsite}`} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                              {u.admissionsInfo.admissionsWebsite}
                            </a>
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div>
                      <div className="mb-2 text-sm text-ink-muted">Acceptance Rate</div>
                      <div className="text-3xl font-display font-bold text-ink mb-1">
                        {u.acceptanceRate}%
                      </div>
                      <div className="text-xs text-ink-muted mb-8">National Avg 52%</div>

                      <div className="font-bold text-ink mb-4">Students also applied to ...</div>
                      <div className="space-y-4">
                        {universities.filter(x => x.id !== u.id && x.region === u.region).slice(0, 3).map(sim => (
                          <div key={sim.id} className="flex items-center gap-3 border-b border-sand-100 pb-3">
                            <Grade grade={sim.grades?.overall || "A-"} size="sm" />
                            <Link to={`/universities/${sim.slug}`} className="text-sm font-medium text-brand-600 hover:underline">
                              {sim.name}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 border-t border-sand-200 text-sm font-medium text-brand-600 hover:bg-sand-50 transition-colors">
                  Read More About Admissions & Acceptance
                </button>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
