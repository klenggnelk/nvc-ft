"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import { getCopy, localize, type Language } from "@/app/lib/language";
import type { Choice, Worksheet } from "@/content/worksheets";

const copyByLanguage: Record<
  Language,
  {
    intro: string;
    answered: (n: number, total: number) => string;
    show: string;
    hide: string;
    clear: string;
    confirmClear: string;
    ours: string;
    same: string;
    different: string;
    open: string;
    saved: string;
  }
> = {
  en: {
    intro: "Choose your answers first. They are saved on this device, so you can come back to them. When we go through the sheet together, press “Show our answers”.",
    answered: (n, t) => `${n} of ${t} answered`,
    show: "Show our answers",
    hide: "Hide our answers",
    clear: "Clear my answers",
    confirmClear: "Yes, clear them",
    ours: "Our answer:",
    same: "Same as yours.",
    different: "Different from yours — a good one to talk about.",
    open: "You haven't answered this one.",
    saved: "Saved on this device only.",
  },
  no: {
    intro: "Velg svarene dine først. De lagres på denne enheten, så du kan komme tilbake til dem. Når vi går gjennom arket sammen, trykker du «Vis våre svar».",
    answered: (n, t) => `${n} av ${t} besvart`,
    show: "Vis våre svar",
    hide: "Skjul våre svar",
    clear: "Slett svarene mine",
    confirmClear: "Ja, slett dem",
    ours: "Vårt svar:",
    same: "Det samme som ditt.",
    different: "Forskjellig fra ditt — fint å snakke om.",
    open: "Du har ikke svart på denne.",
    saved: "Lagres bare på denne enheten.",
  },
  fr: {
    intro: "Choisissez d'abord vos réponses. Elles sont enregistrées sur cet appareil, vous pouvez donc y revenir. Quand nous parcourons la feuille ensemble, appuyez sur « Voir nos réponses ».",
    answered: (n, t) => `${n} sur ${t} répondues`,
    show: "Voir nos réponses",
    hide: "Masquer nos réponses",
    clear: "Effacer mes réponses",
    confirmClear: "Oui, les effacer",
    ours: "Notre réponse :",
    same: "La même que la vôtre.",
    different: "Différente de la vôtre — une bonne occasion d'en parler.",
    open: "Vous n'avez pas répondu à celle-ci.",
    saved: "Enregistré uniquement sur cet appareil.",
  },
  ro: {
    intro: "Alege-ți mai întâi răspunsurile. Ele se salvează pe acest dispozitiv, așa că poți reveni la ele. Când parcurgem fișa împreună, apasă „Vezi răspunsurile noastre”.",
    answered: (n, t) => `${n} din ${t} răspunse`,
    show: "Vezi răspunsurile noastre",
    hide: "Ascunde răspunsurile noastre",
    clear: "Șterge răspunsurile mele",
    confirmClear: "Da, șterge-le",
    ours: "Răspunsul nostru:",
    same: "La fel ca al tău.",
    different: "Diferit de al tău — merită discutat.",
    open: "Nu ai răspuns la aceasta.",
    saved: "Salvat doar pe acest dispozitiv.",
  },
  sw: {
    intro: "Chagua majibu yako kwanza. Yanahifadhiwa kwenye kifaa hiki, kwa hiyo unaweza kuyarudia. Tunapopitia karatasi pamoja, bonyeza “Onyesha majibu yetu”.",
    answered: (n, t) => `${n} kati ya ${t} yamejibiwa`,
    show: "Onyesha majibu yetu",
    hide: "Ficha majibu yetu",
    clear: "Futa majibu yangu",
    confirmClear: "Ndiyo, yafute",
    ours: "Jibu letu:",
    same: "Sawa na lako.",
    different: "Tofauti na lako — ni vizuri kulizungumzia.",
    open: "Hujajibu hili.",
    saved: "Yanahifadhiwa kwenye kifaa hiki tu.",
  },
  am: {
    intro: "መጀመሪያ መልሶቻችሁን ምረጡ። በዚህ መሣሪያ ላይ ይቀመጣሉ፣ ስለዚህ ተመልሳችሁ ልታዩአቸው ትችላላችሁ። ሉሁን አብረን ስንመለከት «መልሶቻችንን አሳይ» የሚለውን ተጫኑ።",
    answered: (n, t) => `ከ${t} ውስጥ ${n} ተመልሰዋል`,
    show: "መልሶቻችንን አሳይ",
    hide: "መልሶቻችንን ደብቅ",
    clear: "መልሶቼን አጥፋ",
    confirmClear: "አዎ፣ አጥፋቸው",
    ours: "የእኛ መልስ፦",
    same: "ከእናንተ ጋር ተመሳሳይ ነው።",
    different: "ከእናንተ የተለየ ነው — ለውይይት ጥሩ ነው።",
    open: "ይህንን አልመለሳችሁም።",
    saved: "በዚህ መሣሪያ ላይ ብቻ ይቀመጣል።",
  },
  pa: {
    intro: "پہلاں اپنے جواب چُنو۔ ایہہ ایس ڈیوائس تے سانبھے جاندے نیں، ایس لئی تسیں فیر ویکھ سکدے او۔ جدوں اسیں اکٹھے شیٹ ویکھاں گے، “ساڈے جواب وکھاؤ” دباؤ۔",
    answered: (n, t) => `${t} وچوں ${n} جواب دتے`,
    show: "ساڈے جواب وکھاؤ",
    hide: "ساڈے جواب لُکاؤ",
    clear: "میرے جواب مٹاؤ",
    confirmClear: "ہاں، مٹا دیو",
    ours: "ساڈا جواب:",
    same: "تہاڈے ورگا۔",
    different: "تہاڈے توں وکھرا — گل کرن لئی چنگا۔",
    open: "تسیں ایہدا جواب نئیں دتا۔",
    saved: "صرف ایس ڈیوائس تے سانبھیا جاندا اے۔",
  },
};

type Answers = Record<string, Choice>;

function load(key: string): Answers {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Answers) : {};
  } catch {
    return {};
  }
}

function save(key: string, answers: Answers) {
  try {
    window.localStorage.setItem(key, JSON.stringify(answers));
  } catch {
    // Storage may be blocked (private mode); answers then last for this visit only.
  }
}

/**
 * An answer sheet for use during a session: participants choose first (kept on their device),
 * then the trainer's answers are revealed with a short explanation. No scores.
 */
export default function AnswerSheet({ sheet }: { sheet: Worksheet }) {
  const { language } = useLanguage();
  const copy = getCopy(copyByLanguage, language);
  const storageKey = `nvc-ft:worksheet:${sheet.id}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [revealed, setRevealed] = useState(false);
  const [confirming, setConfirming] = useState(false);

  // Restore saved choices after the first render (same pattern as LanguageContext).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser storage
    setAnswers(load(storageKey));
  }, [storageKey]);

  const total = sheet.parts.reduce((sum, part) => sum + part.items.length, 0);
  const answered = Object.keys(answers).length;

  function choose(key: string, choice: Choice) {
    setAnswers((prev) => {
      const next = { ...prev, [key]: choice };
      save(storageKey, next);
      return next;
    });
  }

  function clearAll() {
    setAnswers({});
    save(storageKey, {});
    setConfirming(false);
    setRevealed(false);
  }

  const l = (text: Parameters<typeof localize>[0]) => localize(text, language);

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{l(sheet.title)}</h2>
        <p className="text-sm text-muted">{copy.intro}</p>
      </div>

      {sheet.parts.map((part) => (
        <div key={part.id} className="space-y-3">
          <div className="space-y-0.5">
            <h3 className="font-semibold">{l(part.title)}</h3>
            <p className="text-sm text-muted">{l(part.instruction)}</p>
          </div>
          <ol className="space-y-3">
            {part.items.map((item, i) => {
              const key = `${part.id}-${i}`;
              const mine = answers[key];
              return (
                <li key={key} className="space-y-2 rounded-lg border border-border p-3">
                  <p className="text-sm">
                    <span className="me-1 text-muted">{i + 1}.</span>
                    <span className="italic">{l(item.text)}</span>
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label={`${l(part.title)} ${i + 1}`}>
                    {(["a", "b"] as Choice[]).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        aria-pressed={mine === choice}
                        onClick={() => choose(key, choice)}
                        className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                          mine === choice
                            ? "border-accent bg-accent-soft font-medium text-accent"
                            : "border-border hover:border-accent"
                        }`}
                      >
                        {l(choice === "a" ? part.a : part.b)}
                      </button>
                    ))}
                  </div>
                  {revealed && (
                    <div className="space-y-0.5 border-t border-border pt-2 text-sm">
                      <p>
                        <span className="font-medium">{copy.ours}</span>{" "}
                        {l(item.answer === "a" ? part.a : part.b)}
                        <span className="ms-2 text-muted">
                          {mine ? (mine === item.answer ? copy.same : copy.different) : copy.open}
                        </span>
                      </p>
                      <p className="text-muted">{l(item.why)}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm">
        <span className="text-muted">
          {copy.answered(answered, total)} · {copy.saved}
        </span>
        <div className="flex flex-wrap gap-2">
          {confirming ? (
            <button type="button" onClick={clearAll} className="rounded-lg border border-border px-3 py-1.5 hover:border-accent">
              {copy.confirmClear}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              disabled={answered === 0}
              className="rounded-lg border border-border px-3 py-1.5 hover:border-accent disabled:opacity-50"
            >
              {copy.clear}
            </button>
          )}
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            className="rounded-lg bg-accent px-3 py-1.5 font-medium text-white hover:opacity-90 dark:text-background"
          >
            {revealed ? copy.hide : copy.show}
          </button>
        </div>
      </div>
    </section>
  );
}
