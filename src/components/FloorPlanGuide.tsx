import { Compass, FileText, MessageCircle } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Mark True North",
    text: "Stand at the center of your home or plot with a compass app and note which direction the main entrance faces.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Label Rooms & Dimensions",
    text: "Keep a clear photo or PDF of your floor plan with kitchen, bedrooms, toilets, and stairs labeled.",
    icon: FileText,
  },
  {
    num: "03",
    title: "Share on WhatsApp",
    text: "Complete the 3-step form below and send your plan directly to Ar. Rahul Khode for a tailored review.",
    icon: MessageCircle,
  },
];

export function FloorPlanGuide() {
  return (
    <div className="mb-10 rounded-3xl bg-white border border-parchment p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-parchment">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Before You Book
          </span>
          <h2 className="font-serif text-2xl font-semibold text-obsidian mt-0.5">
            How to Prepare Your Floor Plan
          </h2>
        </div>
        <span className="text-xs text-muted">3 quick steps</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STEPS.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="rounded-2xl bg-ivory border border-parchment p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white border border-parchment flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-semibold text-gold-dark">
                  {s.num}
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-obsidian">
                {s.title}
              </h3>
              <p className="text-xs text-graphite leading-relaxed">{s.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
