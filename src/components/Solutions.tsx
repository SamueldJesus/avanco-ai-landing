"use client";

import { useState } from "react";
import {
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  Database,
  Headset,
  Send,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { examples, headings, solutions } from "@/content";
import { Mark, WhatsAppIcon } from "./Brand";

function Handoff() {
  const [active, setActive] = useState(false);
  const [message, details, action] = active
    ? examples.handoff.active
    : examples.handoff.initial;
  return (
    <div className="handoff">
      <div className="relative flex items-center gap-3">
        <span className="person">
          <UserRound />
        </span>
        <span aria-live="polite">
          {message}
          <small>{details}</small>
        </span>
      </div>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => setActive(!active)}
      >
        {active ? <Check /> : <Headset />}
        {action}
      </button>
    </div>
  );
}

function Diagram() {
  const nodes = [WhatsAppIcon, CalendarDays, ShoppingBag, Database, CreditCard];
  return (
    <div className="nodes" aria-hidden="true">
      <svg viewBox="0 0 300 145" fill="none">
        <path
          d="M35 34H84C112 34 102 74 146 74M35 113H84C112 113 102 74 146 74M150 74H247M150 74Q210 74 212 34H270M150 74Q210 74 212 113H270"
          stroke="#55af76"
          strokeWidth="1.5"
        />
      </svg>
      <span className="hub">
        <Mark />
      </span>
      {nodes.map((Icon, i) => (
        <span key={i} className={`node node-${i}`}>
          <Icon />
        </span>
      ))}
    </div>
  );
}

export default function Solutions() {
  const graphics = [
    <div key="chat" className="mini-chat">
      <span>{examples.chat[0]}</span>
      <span>{examples.chat[1]}</span>
      <span>
        <WhatsAppIcon />
        {examples.chat[2]}
      </span>
    </div>,
    <div key="calendar" className="calendar">
      <div>
        {["Seg", "Ter", "Qua", "Qui", "Sex"].map((day, i) => (
          <span key={day}>
            {day}
            <b>{12 + i}</b>
          </span>
        ))}
      </div>
      <p>
        <CalendarDays />
        Consulta <b>14:00</b>
        <Check />
      </p>
    </div>,
    <div key="lead" className="qualification">
      <div>
        <UserRound />
        {examples.leads[0]}
      </div>
      <div>
        <Check />
        {examples.leads[1]}
      </div>
      <div>
        <Check />
        {examples.leads[2]}
      </div>
    </div>,
    <div key="follow" className="follow">
      <span>
        <Clock3 />
        {examples.followTime}
      </span>
      <p>
        {examples.followMessage}
        <Send />
      </p>
    </div>,
    <Diagram key="nodes" />,
    <Handoff key="handoff" />,
  ];
  return (
    <section className="slice solutions" id="solucoes">
      <div className="wrap">
        <h2>{headings.solutions}</h2>
        <div className="bento">
          {solutions.map(([title, text], i) => (
            <article className={`tile tile-${i}`} key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="tile-demo">{graphics[i]}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
