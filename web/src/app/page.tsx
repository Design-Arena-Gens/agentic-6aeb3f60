 "use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Flame,
  LucideIcon,
  RefreshCw,
  Rocket,
  Sparkles,
  Zap
} from "lucide-react";
import {
  AgentInputs,
  AgentPlan,
  generateAgentPlan
} from "@/lib/generateAgentPlan";

const pacingOptions: {
  label: string;
  value: AgentInputs["pacing"];
  description: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Hyperdrive",
    value: "hyper",
    description: "Max chaos, double speed captions, meme cutaways.",
    icon: Zap
  },
  {
    label: "Dynamic",
    value: "dynamic",
    description: "Hooky pacing with crunchy receipts and speed ramps.",
    icon: Sparkles
  },
  {
    label: "Cinematic",
    value: "cinematic",
    description: "High-drama shots, breathing room, story-led tension.",
    icon: Rocket
  }
];

const defaultInputs: AgentInputs = {
  topic: "AI productivity hacks",
  audience: "ambitious solo creators",
  vibe: "high-energy, rebellious",
  pacing: "dynamic",
  risk: 68
};

const buildClipboardPayload = (inputs: AgentInputs, plan: AgentPlan) => {
  const base = [
    `🚀 Viral Shorts Blueprint: ${plan.headline}`,
    ``,
    `Target: ${inputs.audience}`,
    `Vibe: ${inputs.vibe}`,
    ``,
    `🔑 Hook`,
    plan.hook,
    ``,
    `🎬 Narrative Beats`,
    ...plan.narrative.map((step, idx) => `${idx + 1}. ${step}`),
    ``,
    `🔥 Viral Boosters`,
    ...plan.booster.map((item) => `- ${item}`),
    ``,
    `🎧 Soundtrack`,
    plan.soundtrack,
    ``,
    `🎨 Visuals`,
    ...plan.visualStyle.map((item) => `- ${item}`),
    ``,
    `🏁 CTA`,
    plan.callToAction,
    ``,
    `⚔️ Challenge`,
    plan.challenge,
    ``,
    `📈 Receipts`,
    plan.receipts,
    ``,
    `#️⃣ Hashtags`,
    plan.hashtags
  ];

  return base.join("\n");
};

export default function Home() {
  const [inputs, setInputs] = useState<AgentInputs>(defaultInputs);
  const [plan, setPlan] = useState<AgentPlan>(() => generateAgentPlan(defaultInputs));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const scriptPayload = useMemo(() => buildClipboardPayload(inputs, plan), [inputs, plan]);

  const handleGenerate = () => {
    setPlan(generateAgentPlan(inputs));
  };

  const handleRandomize = () => {
    const randomRisk = Math.floor(Math.random() * 60) + 35;
    const randomPacing = pacingOptions[Math.floor(Math.random() * pacingOptions.length)].value;
    const vibeStarts = ["chaotic", "bold", "cinematic", "rebellious", "magnetic", "plot-twist heavy"];
    const randomInputs: AgentInputs = {
      topic: inputs.topic,
      audience: inputs.audience,
      vibe: `${vibeStarts[Math.floor(Math.random() * vibeStarts.length)]}, ${inputs.vibe.split(",")[0] ?? "visionary"}`,
      pacing: randomPacing,
      risk: randomRisk
    };
    setInputs((prev) => ({ ...prev, ...randomInputs }));
    setPlan(generateAgentPlan({ ...inputs, ...randomInputs }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptPayload);
      setCopied(true);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12 text-white md:flex-row md:gap-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[520px] w-[520px] rounded-full bg-pink-500/40 blur-[140px]" />
      <motion.section
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="gradient-border rounded-3xl p-[1px]"
      >
        <div className="glass relative flex h-full flex-col gap-6 rounded-3xl p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Flame className="h-6 w-6 text-orange-300" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">
                Viral Control Tower
              </p>
              <h1 className="text-2xl font-semibold md:text-3xl">
                Engineer your next breakout Short
              </h1>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300">
            Feed the agent with your niche, vibe, and risk tolerance. It will weaponize hooks,
            pacing, and visuals crafted to hijack the Shorts algo and keep rewatches looping.
          </p>

          <div className="flex flex-col gap-5">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Core Topic
              </span>
              <input
                value={inputs.topic}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, topic: event.target.value }))
                }
                placeholder="e.g. Side hustles nobody talks about"
                className="glass gradient-border rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-pink-400/70 focus:bg-white/10"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Audience
              </span>
              <input
                value={inputs.audience}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, audience: event.target.value }))
                }
                placeholder="e.g. burnt-out founders hunting retention"
                className="glass gradient-border rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-pink-400/70 focus:bg-white/10"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Delivery Vibe
              </span>
              <input
                value={inputs.vibe}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, vibe: event.target.value }))
                }
                placeholder="e.g. cinematic swagger, zero-fluff receipts"
                className="glass gradient-border rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-pink-400/70 focus:bg-white/10"
              />
            </label>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
              Pacing Engine
            </span>
            <div className="grid gap-3 md:grid-cols-3">
              {pacingOptions.map((option) => {
                const active = inputs.pacing === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setInputs((prev) => ({ ...prev, pacing: option.value }))}
                    className={`glass relative flex flex-col gap-2 rounded-2xl border px-4 py-4 text-left transition ${
                      active
                        ? "border-white/40 bg-white/15 shadow-[0_0_30px_rgba(236,72,153,0.35)]"
                        : "border-white/10 hover:border-white/20 hover:bg-white/10"
                    }`}
                  >
                    <option.icon className="h-5 w-5 text-pink-300" />
                    <div className="text-base font-semibold">{option.label}</div>
                    <p className="text-xs text-zinc-300">{option.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-zinc-400">
              <span>Risk Mode</span>
              <span className="text-pink-300">{inputs.risk}% chaos</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={inputs.risk}
              onChange={(event) =>
                setInputs((prev) => ({ ...prev, risk: Number(event.target.value) }))
              }
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-pink-400"
            />
            <p className="text-xs text-zinc-400">
              Push risk above 70% to unleash unfiltered plot twists. Stay lower for polished,
              brand-safe swagger.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <button
              type="button"
              onClick={handleGenerate}
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 px-6 py-3 font-semibold text-white transition hover:scale-[1.015]"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-40" />
              <Sparkles className="relative h-5 w-5" />
              Generate Viral Blueprint
              <ArrowRight className="relative h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRandomize}
              className="glass flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
            >
              <RefreshCw className="h-4 w-4" />
              Remix settings
            </button>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-1 flex-col gap-8 pb-16"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Viral playbook
              </p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                {plan.headline}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className={`glass flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                copied ? "border-emerald-300/70 text-emerald-300" : "border-white/10 text-white"
              }`}
            >
              <Copy className="h-4 w-4" />
              {copied ? "Copied" : "Copy rundown"}
            </button>
          </div>
          <div className="glass grid gap-4 rounded-3xl border border-white/10 p-6">
            <div className="flex items-start gap-3">
              <div className="mt-1 rounded-lg bg-white/10 p-2">
                <Flame className="h-4 w-4 text-orange-300" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Hook</p>
                <p className="text-lg font-semibold leading-snug text-white">{plan.hook}</p>
              </div>
            </div>
            <div className="grid gap-3">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Narrative beats
              </p>
              {plan.narrative.map((beat, index) => (
                <div
                  key={index}
                  className="glass flex items-start gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-4"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/50 to-sky-500/40 text-sm font-semibold">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">{beat}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass grid gap-6 rounded-3xl border border-white/10 p-6">
          <SectionHeader title="Viral Boosters" icon={Sparkles} accent="text-amber-300" />
          <div className="grid gap-3 md:grid-cols-2">
            {plan.booster.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="glass rounded-2xl border border-white/5 bg-white/5 px-4 py-4 text-sm text-zinc-200"
              >
                {item}
              </div>
            ))}
          </div>
          <SectionHeader title="Visual Stack" icon={Rocket} accent="text-cyan-300" />
          <div className="grid gap-3 md:grid-cols-2">
            {plan.visualStyle.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="glass rounded-2xl border border-white/5 bg-white/5 px-4 py-4 text-sm text-zinc-200"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Callout
              title="Soundtrack"
              value={plan.soundtrack}
              icon={Zap}
              accent="from-sky-500/40 to-fuchsia-500/30"
            />
            <Callout
              title="Receipts"
              value={plan.receipts}
              icon={Flame}
              accent="from-amber-500/40 to-rose-500/30"
            />
          </div>
        </div>

        <div className="glass grid gap-4 rounded-3xl border border-pink-400/20 p-6">
          <SectionHeader title="Final Sequence" icon={ArrowRight} accent="text-pink-300" />
          <div className="grid gap-3 md:grid-cols-2">
            <div className="glass rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Call to action</p>
              <p className="mt-2 text-sm text-zinc-200">{plan.callToAction}</p>
            </div>
            <div className="glass rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Challenge prompt</p>
              <p className="mt-2 text-sm text-zinc-200">{plan.challenge}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-pink-200">
            <span className="glass rounded-full border border-white/5 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-zinc-400">
              Hashtags
            </span>
            <span className="text-sm text-pink-100">{plan.hashtags}</span>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

function SectionHeader({
  title,
  icon: Icon,
  accent
}: {
  title: string;
  icon: LucideIcon;
  accent?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="glass flex h-10 w-10 items-center justify-center rounded-2xl border border-white/5 bg-white/10">
        <Icon className={`h-5 w-5 ${accent ?? "text-white"}`} />
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">{title}</p>
    </div>
  );
}

function Callout({
  title,
  value,
  icon: Icon,
  accent
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  accent: string;
}) {
  return (
    <div className={`flex flex-col gap-2 rounded-3xl bg-gradient-to-br ${accent} p-[1px]`}>
      <div className="glass flex flex-1 flex-col gap-2 rounded-3xl border border-white/10 bg-white/10 px-4 py-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br ${accent}`}
          >
            <Icon className="h-4 w-4 text-white" />
          </div>
          {title}
        </div>
        <p className="text-sm text-zinc-200">{value}</p>
      </div>
    </div>
  );
}
