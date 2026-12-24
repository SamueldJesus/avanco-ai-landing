import {
  MoonStar,
  Users,
  NotebookPen,
  MessagesSquare,
  Database,
  CalendarCheck,
  Headset,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import {
  headings,
  closing,
  comparison,
  flow,
  problems,
  processSteps,
  questions,
} from "@/content";
import { Contact, Mark } from "./Brand";
import Segments from "./Segments";
import Solutions from "./Solutions";

function Problems() {
  const icons = [MoonStar, Users, NotebookPen];
  return (
    <section className="slice problems wrap">
      <h2>
        {headings.problem[0]} <br />
        {headings.problem[1]}
      </h2>
      <div className="pain-list">
        {problems.map(([title, text], i) => {
          const Icon = icons[i];
          return (
            <div className="pain" key={title}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Flow() {
  const icons = [MessagesSquare, Database, CalendarCheck, Headset];
  return (
    <section id="como-funciona" className="slice flow">
      <div className="wrap">
        <h2>{headings.flow}</h2>
        <ol className="flow-steps">
          <li aria-hidden="true" className="route-line">
            <i />
          </li>
          {flow.map(([title, text], i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="flow-step">
                <span className="flow-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="slice difference wrap">
      <h2>{headings.comparison}</h2>
      <div className="versus">
        {["Chatbot comum", "Avanço AI"].map((label, i) => (
          <div key={label}>
            <h3>
              {i === 1 && <Mark />}
              {label}
            </h3>
            <ul>
              {comparison.map((pair) => (
                <li key={pair[i]}>
                  {i ? <Check /> : <Minus />}
                  {pair[i]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Implementation() {
  return (
    <section className="slice process">
      <div className="wrap">
        <h2>{headings.process}</h2>
        <ol className="process-steps">
          <li aria-hidden="true" className="route-line">
            <i />
          </li>
          {processSteps.map(([title, text], i) => (
            <li className="process-step" key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="slice faq wrap">
      <h2>{headings.faq}</h2>
      <div>
        {questions.map(([q, a]) => (
          <details name="duvidas" key={q}>
            <summary>
              {q}
              <Plus aria-hidden="true" />
            </summary>
            <div>
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="slice closing">
      <div className="wrap relative">
        <h2>{closing.title}</h2>
        <p>{closing.text}</p>
        <Contact>{closing.cta}</Contact>
        <div className="signal-art" aria-hidden="true">
          <svg viewBox="0 0 600 500" fill="none" stroke="currentColor">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <ellipse
                key={i}
                cx="300"
                cy="250"
                rx={365 - i * 12}
                ry={153 - i * 8}
                transform={`rotate(${-26 + i * 2} 300 250)`}
                opacity={0.15 + i * 0.065}
              />
            ))}
            <ellipse
              className="pulse"
              cx="300"
              cy="250"
              rx="269"
              ry="89"
              transform="rotate(-10 300 250)"
              strokeWidth="3"
              strokeDasharray="105 1094"
              strokeLinecap="round"
            />
          </svg>
          <Mark />
        </div>
      </div>
    </section>
  );
}

export default function Sections() {
  return (
    <>
      <Problems />
      <Segments />
      <Solutions />
      <Flow />
      <Comparison />
      <Implementation />
      <FAQ />
      <Closing />
    </>
  );
}
