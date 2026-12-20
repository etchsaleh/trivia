import { useEffect, useMemo, useRef, useState } from "react";
import { BRAND } from "../brand/brand";
import { Logo } from "../brand/Logo";
import { Icon } from "../components/Icon";
import { drawRecapCard, shareOrSave } from "../components/recapCard";
import { highlightVars, recap } from "../game/recap";
import { Confetti } from "../components/fx";
import { Band } from "../components/Band";
import { teamColor, teamStyle } from "../components/teamColors";
import { ranking } from "../game/logic";
import { useI18n } from "../i18n";
import { sfx } from "../sound";
import type { GameState } from "../types";

interface Props {
  state: GameState;
  onAgain: () => void;
  onHome: () => void;
}

export function Results({ state, onAgain, onHome }: Props) {
  const { t, num, lang } = useI18n();
  const order = ranking(state);
  const top = state.teams[order[0]].score;
  const winners = order.filter((i) => state.teams[i].score === top);
  const tie = winners.length > 1;
  const lead = winners[0];

  const highlights = useMemo(() => recap(state), [state]);
  const lines = highlights.map((h) => {
    const vars = Object.fromEntries(
      Object.entries(highlightVars(h, lang)).map(([k, v]) => [
        k,
        typeof v === "number" ? num(v) : v,
      ]),
    );
    return { text: t(`hl_${h.id}` as "hl_star", vars), team: h.team };
  });
  const logoBox = useRef<HTMLDivElement>(null);
  const [sharing, setSharing] = useState<"idle" | "busy" | "saved">("idle");

  const share = async () => {
    setSharing("busy");
    const css = (v: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const color = (i: number) =>
      i < 0 ? css("--paper") : css(`--team-${(i % 4) + 1}`) || css("--accent");
    try {
      const blob = await drawRecapCard({
        dir: lang === "ar" ? "rtl" : "ltr",
        kicker: tie ? t("tie") : t("winner"),
        title: winners.map((i) => state.teams[i].name).join(" & "),
        titleColor: tie ? css("--accent") : color(lead),
        rows: order.map((i) => ({
          name: state.teams[i].name,
          score: num(state.teams[i].score),
          color: color(i),
        })),
        heading: t("recapTitle"),
        lines: lines.map((l) => ({ text: l.text, color: color(l.team) })),
        footer: `${BRAND.name[lang]} · ${new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}`,
        logo: logoBox.current?.querySelector("svg") ?? null,
      });
      const how = await shareOrSave(
        blob,
        `${BRAND.id}-recap.png`,
        BRAND.name[lang],
      );
      setSharing(how === "saved" ? "saved" : "idle");
    } catch {
      setSharing("idle");
    }
  };

  const [burst, setBurst] = useState(0);
  useEffect(() => {
    sfx.win();
    const id = setTimeout(() => setBurst(Date.now()), 250);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="screen results" style={teamStyle(lead)}>
      <section className="results__hero">
        <Band height={36} a={tie ? "var(--accent)" : teamColor(lead)} />
        <p className="results__kicker">{tie ? t("tie") : t("winner")}</p>
        <h1 className="results__name">
          {winners
            .map((i) => state.teams[i].name)
            .join(" & ")
            .split(" ")
            .map((w, i) => (
              <span key={i} style={{ animationDelay: `${200 + i * 120}ms` }}>
                {w}{" "}
              </span>
            ))}
        </h1>
        <p className="results__score">{num(top)}</p>
        <Band height={36} a={tie ? "var(--accent)" : teamColor(lead)} />
      </section>

      <div className="results__side">
        <ol className="ranking">
          {order.map((i) => (
            <li key={i} style={teamStyle(i)}>
              <span className="ranking__name">{state.teams[i].name}</span>
              <span className="ranking__pts">{num(state.teams[i].score)}</span>
            </li>
          ))}
        </ol>

        {lines.length > 0 && (
          <section className="recap" aria-label={t("recapTitle")}>
            <h2 className="recap__title">{t("recapTitle")}</h2>
            <ul>
              {lines.map((l, i) => (
                <li
                  key={i}
                  style={l.team >= 0 ? teamStyle(l.team) : undefined}
                  className={l.team >= 0 ? "is-team" : ""}
                >
                  {l.text}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* The logo the share card is drawn from (kept off screen). */}
      <div ref={logoBox} className="offscreen" aria-hidden="true">
        <Logo />
      </div>

      <Confetti fire={burst} amount={200} />
      <footer className="dock">
        <button
          className="btn btn--ghost"
          onClick={share}
          disabled={sharing === "busy"}
        >
          <Icon name="share" size={18} />
          {sharing === "saved" ? t("cardSaved") : t("shareCard")}
        </button>
        <button className="btn btn--primary btn--xl" onClick={onAgain}>
          {t("playAgain")}
        </button>
        <button className="btn btn--ghost" onClick={onHome}>
          {t("home")}
        </button>
      </footer>
    </main>
  );
}
