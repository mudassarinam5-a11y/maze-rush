
import { useState } from "react";
import { Play, LayoutGrid, Settings as SettingsIcon, BookOpen, Gauge, Lock, Trophy, Sparkles, Volume2, VolumeX, Trash2, Heart, HelpCircle, CloudFog, KeyRound, Clock, Flag, ToggleLeft, ToggleRight, Swords, Info, ShieldCheck, FileText } from "lucide-react";
import { BackButton, ScreenTitle, Shell, Stars } from "./ui";
import { DIFF_INFO, getLevel } from "../game/levels";
import { bestKey, type SaveData } from "../game/save";
import { DIFFS, LEVELS_PER_DIFF, type Diff } from "../game/types";

const card = "rounded-2xl border border-indigo-300/30 bg-[#0c1024]/90 transition hover:bg-indigo-400/15 active:scale-[0.98]";
const fmt = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

const completedCount = (save: SaveData, d: Diff) => Object.keys(save.best).filter((k) => k.startsWith(`${d}:`)).length;
const nextLevelFor = (save: SaveData, d: Diff) => Math.min(save.unlocked[d], LEVELS_PER_DIFF);

// ------------------------------------------------------------------ MAIN MENU
export function MenuScreen({ save, onPlay, onDifficulty, onLevels, onSettings, onHelp, onAbout, onPrivacy, onTerms, onHelpCenter, onDailyChallenge }: { save: SaveData; onPlay: () => void; onDifficulty: () => void; onLevels: () => void; onSettings: () => void; onHelp: () => void; onAbout?: () => void; onPrivacy?: () => void; onTerms?: () => void; onHelpCenter?: () => void; onDailyChallenge?: () => void }) {
  const d = save.settings.difficulty;
  const done = completedCount(save, d);
  const all = save.unlocked[d] > LEVELS_PER_DIFF;
  const lvl = nextLevelFor(save, d);
  const today = new Date().toISOString().slice(0, 10);
  const yesterdayDate = new Date(`${today}T12:00:00Z`);
  yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);
  const yesterday = yesterdayDate.toISOString().slice(0, 10);
  const dailyDone = save.daily?.[today];

  const lastCompleted = save.dailyStreak.lastCompletedDate;
  const currentStreak =
    lastCompleted === today || lastCompleted === yesterday
      ? save.dailyStreak.current
      : 0;

  return (
    <Shell>
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-3 py-2 short:flex-row short:gap-8">
        <div className="anim-slide-up text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.3em] text-cyan-300/90 sm:text-[11px] sm:tracking-[0.35em]">
            <Sparkles className="h-3.5 w-3.5" /> 80 LABYRINTHS · ONE WAY OUT <Sparkles className="h-3.5 w-3.5" />
          </div>
          <h1 className="font-display title-gradient text-[clamp(2.4rem,11vmin,6rem)] font-black leading-[0.95] tracking-tight">
            MAZE RUSH
          </h1>
          <p className="font-display mt-2 text-[clamp(0.7rem,2.4vmin,1.1rem)] font-bold tracking-[0.35em] text-slate-300">ESCAPE CHALLENGE</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="rounded-full border border-indigo-300/25 bg-[#0c1024]/90 px-3 py-1.5 font-semibold text-indigo-200">Difficulty: {DIFF_INFO[d].label}</span>
            <span className="rounded-full border border-emerald-300/25 bg-[#0c1024]/90 px-3 py-1.5 font-semibold text-emerald-200">
              {done}/{LEVELS_PER_DIFF} escaped
            </span>
            <span className="flex items-center gap-1 rounded-full border border-amber-300/25 bg-[#0c1024]/90 px-3 py-1.5 font-semibold text-amber-200">
              <Trophy className="h-3.5 w-3.5" /> {save.totalScore.toLocaleString()} pts
            </span>
          </div>
        </div>

        <div className="anim-slide-up flex w-full max-w-sm flex-col gap-2.5 short:max-w-xs" style={{ animationDelay: "0.12s" }}>
          <button
            onClick={onPlay}
            className="group flex w-full items-center gap-3 rounded-2xl border border-cyan-300/50 bg-gradient-to-r from-cyan-500 to-sky-600 px-4 py-3 text-left shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all hover:shadow-[0_0_50px_rgba(34,211,238,0.55)] active:scale-[0.98]"
          >
            <span className="anim-floaty flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
              <Play className="h-6 w-6 fill-white text-white" />
            </span>
            <span>
              <span className="font-display block text-lg font-black tracking-wide text-white">{all ? "PLAY AGAIN" : done > 0 ? "CONTINUE" : "PLAY"}</span>
              <span className="block text-xs text-cyan-100/90">
                {DIFF_INFO[d].label} · {all ? `Replay Level ${LEVELS_PER_DIFF}` : `Level ${lvl}`} — {getLevel(d, all ? LEVELS_PER_DIFF : lvl).name}
              </span>
            </span>
          </button>

          <button
            onClick={onDailyChallenge}
            className="flex w-full items-center gap-3 rounded-2xl border border-amber-300/40 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-4 py-3 text-left transition hover:from-amber-500/30 hover:to-orange-500/30 active:scale-[0.98]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15">
              <Trophy className="h-6 w-6 text-amber-300" />
            </span>
            <span>
              <span className="font-display block text-base font-black tracking-wide text-amber-200">DAILY CHALLENGE</span>
              <span className="block text-xs text-amber-100/80">
                {dailyDone ? `Completed today · Best ${fmt(dailyDone.time)}` : "A brand-new maze every day"}
              </span>
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-orange-300/30 bg-orange-500/10 px-3 py-2 text-center">
              <div className="text-lg font-black text-orange-300">🔥 {currentStreak}</div>
              <div className="text-[10px] font-bold tracking-wider text-orange-100/80">CURRENT STREAK</div>
            </div>
            <div className="rounded-xl border border-amber-300/30 bg-amber-500/10 px-3 py-2 text-center">
              <div className="text-lg font-black text-amber-300">🏆 {save.dailyStreak.best}</div>
              <div className="text-[10px] font-bold tracking-wider text-amber-100/80">BEST STREAK</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={onDifficulty} className={`${card} flex items-center gap-2 px-3 py-3`}>
              <Gauge className="h-5 w-5 shrink-0 text-amber-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">DIFFICULTY</span>
            </button>
            <button onClick={onLevels} className={`${card} flex items-center gap-2 px-3 py-3`}>
              <LayoutGrid className="h-5 w-5 shrink-0 text-indigo-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">LEVEL SELECT</span>
            </button>
            <button onClick={onHelp} className={`${card} flex items-center gap-2 px-3 py-3`}>
              <BookOpen className="h-5 w-5 shrink-0 text-violet-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">HOW TO PLAY</span>
            </button>
            <button onClick={onSettings} className={`${card} flex items-center gap-2 px-3 py-3`}>
              <SettingsIcon className="h-5 w-5 shrink-0 text-slate-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">SETTINGS</span>
            </button>
            <button onClick={onAbout} className={`${card} col-span-2 flex items-center justify-center gap-2 px-3 py-3`}>
              <Info className="h-5 w-5 text-cyan-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">ABOUT US</span>
            </button>
            <button onClick={onPrivacy} className={`${card} col-span-2 flex items-center justify-center gap-2 px-3 py-3`}>
              <ShieldCheck className="h-5 w-5 text-cyan-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">PRIVACY POLICY</span>
            </button>
            <button onClick={onTerms} className={`${card} col-span-2 flex items-center justify-center gap-2 px-3 py-3`}>
              <FileText className="h-5 w-5 text-cyan-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">TERMS & CONDITIONS</span>
            </button>
            <button onClick={onHelpCenter} className={`${card} col-span-2 flex items-center justify-center gap-2 px-3 py-3`}>
              <HelpCircle className="h-5 w-5 text-cyan-300" />
              <span className="font-display text-xs font-bold text-white sm:text-sm">HELP CENTER</span>
            </button>
          </div>
          <p className="mt-1 text-center text-[11px] text-slate-500 short:hidden">Progress saves automatically in your browser · WASD / Arrows / Swipe / D-Pad</p>
        </div>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ DIFFICULTY
export function DifficultyScreen({ save, onPick, onBack }: { save: SaveData; onPick: (d: Diff) => void; onBack: () => void }) {
  const accent: Record<Diff, string> = {
    easy: "border-emerald-300/40 hover:bg-emerald-400/10",
    normal: "border-cyan-300/40 hover:bg-cyan-400/10",
    hard: "border-violet-300/40 hover:bg-violet-400/10",
    impossible: "border-rose-300/40 hover:bg-rose-400/10",
  };
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Each difficulty has its own 20 levels and its own saved progress.">SELECT DIFFICULTY</ScreenTitle>
      <div className="anim-slide-up mt-3 grid w-full gap-2.5 sm:grid-cols-2 short:grid-cols-2">
        {DIFFS.map((d) => {
          const L1 = getLevel(d, 1);
          const L20 = getLevel(d, LEVELS_PER_DIFF);
          const active = save.settings.difficulty === d;
          return (
            <button key={d} onClick={() => onPick(d)} className={`rounded-2xl border bg-[#0c1024]/90 p-3 text-left transition active:scale-[0.98] ${accent[d]} ${active ? "ring-2 ring-cyan-300/70" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-black text-white">{DIFF_INFO[d].label.toUpperCase()}</span>
                <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">{completedCount(save, d)}/{LEVELS_PER_DIFF}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{DIFF_INFO[d].blurb}</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-300">
                <span className="flex items-center gap-1"><Heart className="h-3 w-3 text-rose-300" />{L20.hearts === L1.hearts ? L1.hearts : `${L1.hearts}→${L20.hearts}`}</span>
                <span className="flex items-center gap-1"><HelpCircle className="h-3 w-3 text-cyan-300" />{L1.hints < 0 ? "Unlimited" : L1.hints === L20.hints ? L1.hints : `${L1.hints}→${L20.hints}`}</span>
                <span className="flex items-center gap-1"><CloudFog className="h-3 w-3 text-indigo-300" />{L1.fogRadius > 0 ? "Fog" : "No fog"}</span>
                <span className="flex items-center gap-1"><Swords className="h-3 w-3 text-amber-300" />{L1.width - 1 >> 1}×{L1.height - 1 >> 1} → {L20.width - 1 >> 1}×{L20.height - 1 >> 1}</span>
              </div>
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ LEVEL SELECT
export function LevelSelectScreen({ save, onPick, onDifficulty, onBack }: { save: SaveData; onPick: (n: number) => void; onDifficulty: (d: Diff) => void; onBack: () => void }) {
  const d = save.settings.difficulty;
  const unlocked = save.unlocked[d];
  return (
    <Shell wide>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Beat a level to unlock the next one. Stars reward speed and efficiency.">LEVEL SELECT</ScreenTitle>
      <div className="anim-slide-up mt-3 flex flex-wrap justify-center gap-1.5">
        {DIFFS.map((x) => (
          <button key={x} onClick={() => onDifficulty(x)} className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition active:scale-95 ${x === d ? "bg-cyan-500 text-[#04121a] shadow-[0_0_18px_rgba(34,211,238,0.45)]" : "border border-indigo-300/25 bg-[#0c1024]/90 text-slate-300 hover:bg-indigo-400/15"}`}>
            {DIFF_INFO[x].label}
          </button>
        ))}
      </div>
      <div className="anim-slide-up mt-3 grid w-full grid-cols-4 gap-2 pb-2 sm:grid-cols-5">
        {Array.from({ length: LEVELS_PER_DIFF }, (_, i) => i + 1).map((n) => {
          const locked = n > unlocked;
          const best = save.best[bestKey(d, n)];
          return (
            <button key={n} disabled={locked} onClick={() => onPick(n)} className={`flex flex-col items-center rounded-2xl border px-1.5 py-2 transition ${locked ? "cursor-not-allowed border-slate-700/40 bg-[#0a0d1d]/80 opacity-60" : best ? "border-emerald-300/30 bg-emerald-400/[0.07] hover:bg-emerald-400/15 active:scale-95" : "border-cyan-300/30 bg-cyan-400/[0.06] hover:bg-cyan-400/15 active:scale-95"}`} aria-label={`Level ${n}${locked ? " (locked)" : ""}`}>
              {locked ? <Lock className="h-5 w-5 text-slate-500" /> : <span className="font-display text-xl font-black text-white">{n}</span>}
              <span className="mt-0.5 line-clamp-1 w-full text-center text-[9px] font-medium text-slate-400">{locked ? "Locked" : getLevel(d, n).name}</span>
              {best ? <span className="mt-1 flex flex-col items-center gap-0.5"><Stars n={best.stars} size="h-3 w-3" /><span className="flex items-center gap-0.5 text-[9px] tabular-nums text-slate-500"><Clock className="h-2.5 w-2.5" /> {fmt(best.time)}</span></span> : (!locked && <span className="mt-1 text-[9px] text-cyan-300/80">NEW</span>)}
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ SETTINGS
export function SettingsScreen({ save, onChange, onReset, onBack }: { save: SaveData; onChange: (s: SaveData["settings"]) => void; onReset: () => void; onBack: () => void }) {
  const s = save.settings;
  const [confirm, setConfirm] = useState(false);
  const row = "flex w-full items-center justify-between gap-3 rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 px-4 py-3 text-left";
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle>SETTINGS</ScreenTitle>
      <div className="anim-slide-up mt-3 flex w-full max-w-md flex-col gap-2.5">
        <button className={row} onClick={() => onChange({ ...s, sound: !s.sound })}>
          <span className="flex items-center gap-3">{s.sound ? <Volume2 className="h-5 w-5 text-cyan-300" /> : <VolumeX className="h-5 w-5 text-slate-400" />}<span className="font-display text-sm font-bold text-white">SOUND</span></span>
          <span className="flex items-center gap-2 text-sm text-slate-300">{s.sound ? "On" : "Off"} {s.sound ? <ToggleRight className="h-6 w-6 text-cyan-300" /> : <ToggleLeft className="h-6 w-6 text-slate-500" />}</span>
        </button>
        <button className={row} onClick={() => onChange({ ...s, shake: !s.shake })}>
          <span className="flex items-center gap-3"><Flag className="h-5 w-5 text-rose-300" /><span className="font-display text-sm font-bold text-white">SCREEN SHAKE</span></span>
          <span className="flex items-center gap-2 text-sm text-slate-300">{s.shake ? "On" : "Off"} {s.shake ? <ToggleRight className="h-6 w-6 text-cyan-300" /> : <ToggleLeft className="h-6 w-6 text-slate-500" />}</span>
        </button>
        <div className={`${row} flex-col !items-stretch`}>
          <span className="flex items-center gap-3"><KeyRound className="h-5 w-5 text-amber-300" /><span className="font-display text-sm font-bold text-white">TOUCH CONTROLS</span></span>
          <div className="grid grid-cols-3 gap-1.5">
            {(["auto", "on", "off"] as const).map((o) => <button key={o} onClick={() => onChange({ ...s, touch: o })} className={`rounded-lg px-2 py-1.5 text-xs font-bold uppercase transition active:scale-95 ${s.touch === o ? "bg-cyan-500 text-[#04121a]" : "border border-indigo-300/25 bg-indigo-400/10 text-slate-300"}`}>{o}</button>)}
          </div>
        </div>
        {confirm ? (
          <div className={`${row} !border-rose-300/40`}>
            <span className="text-sm text-rose-100">Erase all saved progress?</span>
            <span className="flex gap-1.5">
              <button onClick={() => { onReset(); setConfirm(false); }} className="rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-bold text-white">YES</button>
              <button onClick={() => setConfirm(false)} className="rounded-lg border border-indigo-300/30 px-3 py-1.5 text-xs font-bold text-slate-200">NO</button>
            </span>
          </div>
        ) : (
          <button className={`${row} hover:bg-rose-400/10`} onClick={() => setConfirm(true)}>
            <span className="flex items-center gap-3"><Trash2 className="h-5 w-5 text-rose-300" /><span className="font-display text-sm font-bold text-white">RESET PROGRESS</span></span>
          </button>
        )}
        <div className="mt-2 rounded-2xl border border-indigo-300/20 bg-[#0c1024]/80 px-4 py-3 text-center text-sm leading-relaxed text-slate-300">
          <p>There are 4 difficulty levels: Easy, Normal, Hard, and Impossible.</p>
          <p className="mt-2">Every difficulty has 20 levels.</p>
          <p className="mt-2">As the level increases, the difficulty gradually increases within the selected difficulty mode.</p>
        </div>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ HOW TO PLAY
export function HelpScreen({ onBack }: { onBack: () => void }) {
  const items = [
    ["Move", "WASD or arrow keys. On touch screens, swipe on the maze or use the on-screen pad."],
    ["Keys and doors", "Collect a golden key to open one locked door. Each key opens a single door."],
    ["Switches and gates", "Step on the violet switch to open the sealed violet gates."],
    ["Spikes", "Spikes rise and fall. Wait on a safe tile, then cross while they are down."],
    ["Red sentinels", "They patrol in a fixed rhythm. Wait at a junction until one moves away, then cross."],
    ["Hearts", "A hit costs one heart and sends you back to your last checkpoint. You have a short moment of protection afterwards. Lose every heart and the level is lost."],
    ["Hints", "Press H or tap HINT to show a glowing trail to your next objective. Hints are limited on harder difficulties."],
    ["Fog", "On Hard and Impossible, fog hides the maze. Spikes and sentinels still glow through it."],
    ["Goal", "Reach the emerald portal to escape. P pauses, R restarts the level and M toggles sound."],
  ];
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle>HOW TO PLAY</ScreenTitle>
      <div className="anim-slide-up mt-3 flex w-full max-w-xl flex-col gap-2 pb-2">
        {items.map(([t, d]) => <div key={t} className="rounded-2xl border border-indigo-300/20 bg-[#0c1024]/90 px-4 py-2.5"><div className="font-display text-xs font-bold tracking-wider text-cyan-300">{t.toUpperCase()}</div><div className="mt-0.5 text-sm text-slate-300">{d}</div></div>)}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ ABOUT US
export function AboutScreen({ onBack }: { onBack: () => void }) {
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Get to know the game and its developer.">ABOUT US</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        <div className="rounded-2xl border border-cyan-300/30 bg-[#0c1024]/90 p-5 text-center">
          <h3 className="font-display text-2xl font-black tracking-wide text-cyan-300">MAZE RUSH</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">Maze Rush is an exciting maze puzzle game designed to challenge your problem-solving skills and provide an enjoyable gaming experience.</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">The game features 80 challenging levels across four difficulty modes: Easy, Normal, Hard, and Impossible. Find your way through the maze and reach the exit!</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">OUR MISSION</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Our mission is to provide players with an enjoyable, engaging, and challenging gaming experience while encouraging logical thinking and problem-solving skills.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">DEVELOPER</h3>
          <p className="mt-2 text-base font-bold text-cyan-300">Mudassir Inam</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Maze Rush is independently developed and maintained by Mudassir Inam.</p>
        </div>
        <p className="text-center text-xs text-slate-500">Thank you for playing Maze Rush!</p>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ PRIVACY POLICY
export function PrivacyPolicyScreen({ onBack }: { onBack: () => void }) {
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="How Maze Rush handles game data and privacy.">PRIVACY POLICY</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        <p className="text-xs text-slate-500">Last updated: November 6, 2026</p>
        <div className="rounded-2xl border border-cyan-300/30 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-cyan-300">1. INTRODUCTION</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Welcome to Maze Rush. This Privacy Policy explains how the Maze Rush game handles information when you visit and play our browser-based game.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">2. PERSONAL INFORMATION</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Maze Rush does not require you to create an account or provide personal details to play the game.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">3. GAME DATA AND LOCAL STORAGE</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Maze Rush uses your browser's Local Storage to save game progress and settings on your device. This may include unlocked levels, best results such as stars, completion times and scores, total score, sound preferences, difficulty settings, screen shake settings and touch controls.</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">This information helps the game remember your progress and preferences. Clearing your browser's site data or changing your device or browser may remove or reset your saved progress.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">4. THIRD-PARTY SERVICES</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">The Maze Rush website is hosted by Netlify. The hosting provider may process technical information when visitors access the website. Please review Netlify's own privacy policy to understand its data practices.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">5. DATA SECURITY</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Game progress is stored in your browser on your device. We recommend keeping your browser and device updated and using them securely.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">6. CHILDREN'S PRIVACY</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Maze Rush does not require players to submit personal information or create an account to play.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">7. CHANGES TO THIS POLICY</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">We may update this Privacy Policy when the game or its services change. Any updates will be published on this page.</p>
        </div>
        <div className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
          <h3 className="font-display text-lg font-bold text-white">8. CONTACT</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Developer: Mudassir Inam</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">For privacy-related questions, please use the contact information provided on the Maze Rush Contact Us page.</p>
        </div>
        <p className="text-center text-xs text-slate-500">Thank you for playing Maze Rush!</p>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ TERMS & CONDITIONS
export function TermsScreen({ onBack }: { onBack: () => void }) {
  const sections = [
    { title: "1. ACCEPTANCE OF TERMS", body: "By accessing or playing Maze Rush, you agree to these Terms & Conditions. If you do not agree with these terms, please do not use the game." },
    { title: "2. ABOUT THE GAME", body: "Maze Rush is a browser-based puzzle game provided for entertainment. The game includes 80 levels across four difficulty modes: Easy, Normal, Hard, and Impossible." },
    { title: "3. GAME RULES AND FAIR USE", body: "You agree to use the game fairly and not to intentionally interfere with its operation, attempt to disrupt the website, or misuse any part of the game." },
    { title: "4. INTELLECTUAL PROPERTY", body: "Unless otherwise stated, the Maze Rush name, game design, text, graphics, and original game materials are owned by or used by the developer. You may play the game for personal, non-commercial entertainment. You must not copy, republish, sell, or redistribute the game or its materials without permission." },
    { title: "5. USER RESPONSIBILITIES", body: "You are responsible for using a compatible and reasonably secure browser and device. Your game progress may be stored in your browser. Clearing browser site data or changing devices or browsers may remove saved progress." },
    { title: "6. AVAILABILITY AND UPDATES", body: "We may update, improve, suspend, or change parts of Maze Rush when needed. We aim to keep the game available, but uninterrupted access cannot be guaranteed." },
    { title: "7. LIMITATION OF LIABILITY", body: "Maze Rush is provided on an as-available basis for entertainment. To the extent permitted by applicable law, the developer is not responsible for losses arising from temporary unavailability, lost browser-stored progress, or issues caused by a user's device, browser, or internet connection." },
    { title: "8. CHANGES TO THESE TERMS", body: "These Terms & Conditions may be updated as the game or website changes. Any revised version will be published on this page. Continued use of the game after an update means you accept the revised terms." },
    { title: "9. CONTACT INFORMATION", body: "For questions about these Terms & Conditions, please use the contact information that will be provided on the Maze Rush Help Center page." }
  ];

  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Please read the rules for using Maze Rush.">TERMS & CONDITIONS</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        <p className="text-xs text-slate-500">Last updated: November 7, 2026</p>
        {sections.map((section, index) => (
          <div key={section.title} className={`rounded-2xl border ${index === 0 ? "border-cyan-300/30" : "border-indigo-300/25"} bg-[#0c1024]/90 p-5`}>
            <h3 className={`font-display text-lg font-bold ${index === 0 ? "text-cyan-300" : "text-white"}`}>{section.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{section.body}</p>
          </div>
        ))}
        <p className="text-center text-xs text-slate-500">Thank you for playing Maze Rush!</p>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ HELP CENTER
export function HelpCenterScreen({ onBack, onFAQ, onContact, onDisclaimer, onCookiePolicy }: { onBack: () => void; onFAQ: () => void; onContact: () => void; onDisclaimer: () => void; onCookiePolicy: () => void }) {
  const items = [
    { title: "FAQ", description: "Find answers to common questions.", icon: HelpCircle, action: onFAQ },
    { title: "CONTACT US", description: "Learn how to get in touch with us.", icon: Info, action: onContact },
    { title: "DISCLAIMER", description: "Important information about the game.", icon: FileText, action: onDisclaimer },
    { title: "COOKIE POLICY", description: "Learn how browser storage and cookies are handled.", icon: ShieldCheck, action: onCookiePolicy },
  ];

  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="How can we help you?">HELP CENTER</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.title} onClick={item.action} className={`${card} flex w-full items-center gap-4 p-4 text-left`}>
              <Icon className="h-6 w-6 shrink-0 text-cyan-300" />
              <span>
                <span className="font-display block text-sm font-bold text-white">{item.title}</span>
                <span className="mt-1 block text-xs text-slate-400">{item.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ FAQ
export function FAQScreen({ onBack }: { onBack: () => void }) {
  const items = [
    ["What is Maze Rush?", "Maze Rush is a browser-based maze puzzle game with 80 levels across four difficulty modes."],
    ["Is Maze Rush free to play?", "Yes. You can play Maze Rush for free on our website."],
    ["How many levels are available?", "There are 80 levels in total: 20 Easy, 20 Normal, 20 Hard, and 20 Impossible."],
    ["How do I control the player?", "Use WASD keys or the arrow keys. On touch devices, swipe on the maze or use the on-screen controls."],
    ["How is my progress saved?", "Your game progress and settings are saved locally in your browser."],
    ["Will my progress transfer to another device?", "No. Progress is stored in your current browser and may not transfer to another device or browser."],
    ["What happens if I clear my browser data?", "Your saved game progress may be deleted when you clear your browser's site data."],
    ["How can I contact the developer?", "Please visit the Contact Us section in our Help Center for contact information."],
  ];

  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Answers to common questions about Maze Rush.">FAQ</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        {items.map(([question, answer]) => (
          <div key={question} className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-4">
            <h3 className="font-display text-sm font-bold text-cyan-300">{question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{answer}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ CONTACT US
export function ContactScreen({ onBack }: { onBack: () => void }) {
  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="We appreciate your feedback and questions.">CONTACT US</ScreenTitle>
      <div className="anim-slide-up mt-4 w-full max-w-xl rounded-2xl border border-cyan-300/30 bg-[#0c1024]/90 p-5 text-center">
        <Info className="mx-auto h-9 w-9 text-cyan-300" />
        <p className="mt-4 text-sm leading-relaxed text-slate-300">Our contact information will be available soon. Thank you for your patience.</p>
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ DISCLAIMER
export function DisclaimerScreen({ onBack }: { onBack: () => void }) {
  const sections = [
    ["1. GENERAL INFORMATION", "Maze Rush is a browser-based puzzle game provided for entertainment and personal enjoyment."],
    ["2. NO GUARANTEE", "We make reasonable efforts to keep the game working properly. However, we do not guarantee that the website or game will always be available, uninterrupted, or error-free."],
    ["3. GAME PROGRESS", "Game progress is stored in your browser. We are not responsible for progress lost because of browser data removal, device changes, technical problems, or other circumstances beyond our control."],
    ["4. EXTERNAL SERVICES", "Maze Rush is hosted using Netlify. External services may have their own terms, privacy policies, and data practices."],
    ["5. USE AT YOUR OWN RISK", "You use the game at your own discretion. Please use a compatible and reasonably secure browser and device."],
    ["6. CHANGES", "We may update this Disclaimer when necessary. Any changes will be published on this page."],
  ];

  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="Important information about using Maze Rush.">DISCLAIMER</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        <p className="text-xs text-slate-500">Last updated: November 9, 2026</p>
        {sections.map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
            <h3 className="font-display text-lg font-bold text-cyan-300">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{body}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}

// ------------------------------------------------------------------ COOKIE POLICY
export function CookiePolicyScreen({ onBack }: { onBack: () => void }) {
  const sections = [
    ["1. INTRODUCTION", "This Cookie Policy explains how Maze Rush uses browser storage and how information may be stored on your device when you use the game."],
    ["2. LOCAL STORAGE", "Maze Rush uses your browser's Local Storage to save game progress and settings, such as unlocked levels, scores, sound preferences, and difficulty settings."],
    ["3. COOKIES", "The game does not currently require account registration or use cookies for its core gameplay. However, hosting or third-party services may use their own technologies."],
    ["4. MANAGING STORAGE", "You can manage or clear website data through your browser settings. Clearing this data may remove your saved game progress and preferences."],
    ["5. THIRD-PARTY SERVICES", "Our website is hosted by Netlify. Please review the relevant third-party policies to learn about their use of cookies or similar technologies."],
    ["6. POLICY UPDATES", "We may update this Cookie Policy as the game or website changes. Updates will be published on this page."],
  ];

  return (
    <Shell>
      <BackButton onClick={onBack} />
      <ScreenTitle sub="How browser storage and similar technologies work.">COOKIE POLICY</ScreenTitle>
      <div className="anim-slide-up mt-4 flex w-full max-w-xl flex-col gap-3 pb-4">
        <p className="text-xs text-slate-500">Last updated: November 9, 2026</p>
        {sections.map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-indigo-300/25 bg-[#0c1024]/90 p-5">
            <h3 className="font-display text-lg font-bold text-cyan-300">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{body}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}
