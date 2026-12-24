"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BellRing,
  Boxes,
  BriefcaseBusiness,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarSearch,
  Check,
  CheckCheck,
  ClipboardList,
  ContactRound,
  CreditCard,
  Link2,
  PackageCheck,
  PackageSearch,
  PhoneCall,
  Play,
  ScanLine,
  ShoppingBag,
  ShoppingCart,
  SkipForward,
  Stethoscope,
  Truck,
  Workflow,
} from "lucide-react";
import { demo, headings, scenarios } from "@/content";
import { Mark, WhatsAppIcon } from "./Brand";
import "./segments.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const graphics = [
  {
    tab: Stethoscope,
    steps: [CalendarSearch, CalendarCheck, BellRing],
    result: CalendarDays,
  },
  {
    tab: ShoppingBag,
    steps: [PackageSearch, ShoppingCart, CreditCard],
    result: Link2,
  },
  { tab: Truck, steps: [ClipboardList, ScanLine, Boxes], result: PackageCheck },
  {
    tab: BriefcaseBusiness,
    steps: [ClipboardList, ContactRound, CalendarClock],
    result: PhoneCall,
  },
];

// The three endpoints match the centers of the action rows.
const wires = [
  "M0 200H150",
  "M150 200C228 200 211 96 274 96H300",
  "M150 200C220 200 219 176 274 176H300",
  "M150 200C236 200 213 256 274 256H300",
];

function Signal() {
  return (
    <div className="signal-map" aria-hidden="true">
      <svg
        className="wires"
        viewBox="0 0 300 400"
        fill="none"
        preserveAspectRatio="none"
      >
        {wires.map((d, i) => (
          <g key={d}>
            <path d={d} vectorEffect="non-scaling-stroke" className="wire" />
            <path
              d={d}
              vectorEffect="non-scaling-stroke"
              pathLength="100"
              className={`wave wave-${i}`}
            />
          </g>
        ))}
      </svg>
      <svg className="wires-vertical" viewBox="0 0 100 140" fill="none">
        <path className="wire" d="M50 0V140" />
        <path d="M50 0V70" pathLength="100" className="wave wave-0" />
        {[1, 2, 3].map((i) => (
          <path
            key={i}
            d="M50 70V140"
            pathLength="100"
            className={`wave wave-${i}`}
          />
        ))}
      </svg>
      <div className="signal-origin" />
      <div className="signal-core">
        <div className="signal-orbit" />
        <div className="signal-lens">
          <Mark />
        </div>
      </div>
    </div>
  );
}

function Scenario({
  index,
  selected,
  playing,
  toggle,
}: {
  index: number;
  selected: boolean;
  playing: boolean;
  toggle: () => void;
}) {
  const current = scenarios[index];
  const { steps, result: ResultIcon } = graphics[index];
  return (
    <div
      className="example"
      id={`cenario-${index}`}
      role="tabpanel"
      inert={!selected}
      aria-hidden={!selected}
      tabIndex={selected ? 0 : -1}
      aria-labelledby={`segmento-${index}`}
    >
      <div className="example-chat">
        <div className="conversation-head">
          <WhatsAppIcon />
          <div>
            <strong>WhatsApp</strong>
            <span>{demo.label}</span>
          </div>
          <button type="button" className="play-demo" onClick={toggle}>
            {playing ? <SkipForward /> : <Play />}
            {playing ? demo.skip : demo.play}
          </button>
        </div>
        <div className="example-log">
          {current.chat.map((text, i) => (
            <div className="log-row" key={i}>
              <div>
                <span className="sr-only">
                  {i % 2 === 0 ? current.person : "Avanço AI"}.{" "}
                </span>
                {text}
                <small>
                  {current.time} {i % 2 === 1 && <CheckCheck />}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Signal />
      <div className="example-flow">
        <h3>
          <Workflow aria-hidden="true" />
          {demo.actions}
        </h3>
        <ol>
          {current.steps.map(([label, detail], i) => {
            const Icon = steps[i];
            return (
              <li key={label}>
                <span className="action-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </div>
                <Check className="done" aria-hidden="true" />
              </li>
            );
          })}
        </ol>
        <div className="example-result">
          <span className="success-stamp" aria-hidden="true">
            <Check />
          </span>
          <div>
            <strong>{current.result}</strong>
            <span>{current.detail}</span>
          </div>
          <div className="ticket-end" aria-hidden="true">
            <ResultIcon />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Segments() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const transition = useRef<"entry" | "switch" | "none">("entry");

  useGSAP(
    () => {
      const active = panel.current!.children[selected] as HTMLElement;
      const select = gsap.utils.selector(active);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const send = (tl: gsap.core.Timeline, i: number, start: number) => {
          tl.fromTo(
            select(`.wave-${i}`),
            { strokeDashoffset: 18 },
            { strokeDashoffset: -100, duration: 0.6, ease: "power1.inOut" },
            start,
          );
        };
        if (!playing) {
          if (transition.current === "none") return;
          const firstView = transition.current === "entry";
          const pulse = gsap.timeline({
            scrollTrigger: firstView
              ? {
                  trigger: active.querySelector(".signal-map"),
                  start: "center 90%",
                  once: true,
                }
              : undefined,
          });
          send(pulse, 0, 0);
          [1, 2, 3].forEach((branch, i) =>
            send(pulse, branch, 0.44 + i * 0.12),
          );
          pulse.fromTo(
            select(".signal-lens"),
            { scale: 1 },
            { scale: 1.055, duration: 0.24, yoyo: true, repeat: 1 },
            0.36,
          );
          if (!firstView) {
            gsap.from(select(".example-log, .example-flow"), {
              y: 5,
              opacity: 0.65,
              duration: 0.21,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
          }
          return;
        }
        const messages = select(".log-row");
        const actions = select(".example-flow li");
        const tl = gsap.timeline({
          defaults: { duration: 0.35, ease: "power3.out" },
          onComplete: () => setPlaying(false),
        });
        const message = { opacity: 0, y: 8, scale: 0.97 };
        tl.from(messages[0], message, 0)
          .from(messages[1], message, 1.48)
          .from(messages[2], message, 2.85)
          .from(messages[3], message, 4.7);
        for (const [i, start] of [1.18, 4.02, 5.73].entries()) {
          if (i !== 2) send(tl, 0, start - 0.85);
          send(tl, i + 1, start - 0.44);
          tl.fromTo(
            select(".signal-lens"),
            { scale: 1 },
            { scale: 1.065, duration: 0.25, repeat: 1, yoyo: true },
            start - 0.48,
          )
            .from(actions[i], { opacity: 0.22, x: -5 }, start)
            .from(
              actions[i].querySelector(".done"),
              { opacity: 0, scale: 0.75 },
              start + 0.1,
            );
        }
        tl.from(
          select(".example-result"),
          { opacity: 0, y: 10, duration: 0.5 },
          6.2,
        );
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        if (playing) setPlaying(false);
      });
      return () => media.revert();
    },
    { scope: panel, dependencies: [selected, playing], revertOnUpdate: true },
  );

  function choose(i: number, keyboard = false) {
    if (keyboard)
      tabs.current
        ?.querySelectorAll("button")
        [i].focus({ preventScroll: true });
    if (selected === i) return;
    transition.current = keyboard ? "none" : "switch";
    setPlaying(false);
    setSelected(i);
  }
  function arrows(e: KeyboardEvent) {
    const n = scenarios.length;
    const target = (
      {
        ArrowRight: (selected + 1) % n,
        ArrowLeft: (selected + n - 1) % n,
        Home: 0,
        End: n - 1,
      } as Record<string, number>
    )[e.key];
    if (target !== undefined) {
      e.preventDefault();
      choose(target, true);
    }
  }

  return (
    <section
      id="segmentos"
      className="slice segments"
      aria-labelledby="segments-title"
    >
      <div className="wrap">
        <div className="segment-head">
          <h2 id="segments-title">{headings.scenarios}</h2>
          <div
            className="tabs"
            role="tablist"
            aria-label="Segmentos"
            onKeyDown={arrows}
            ref={tabs}
          >
            {scenarios.map(({ name }, i) => {
              const Icon = graphics[i].tab;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  id={`segmento-${i}`}
                  aria-controls={`cenario-${i}`}
                  aria-selected={i === selected}
                  tabIndex={i === selected ? 0 : -1}
                  onClick={(e) => choose(i, e.detail === 0)}
                >
                  <Icon aria-hidden="true" />
                  {name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="examples" ref={panel}>
          {scenarios.map(({ name }, index) => (
            <Scenario
              key={name}
              index={index}
              selected={index === selected}
              playing={index === selected && playing}
              toggle={() => {
                transition.current = "none";
                setPlaying((v) => !v);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
