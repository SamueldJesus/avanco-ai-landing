"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  BatteryFull,
  Bell,
  CalendarCheck2,
  Camera,
  Check,
  CheckCheck,
  ChevronLeft,
  Ellipsis,
  Mic,
  Phone as Call,
  Plus,
  ShoppingBag,
  Signal,
  Sticker,
  Users,
  UserRoundCheck,
  UserRoundPlus,
  Video,
  Wifi,
  Pause,
  Play,
  MessagesSquare,
  Clock3,
} from "lucide-react";
import { phone } from "@/content";
import { Mark } from "./Brand";

gsap.registerPlugin(useGSAP);

function Dashboard() {
  return (
    <div className="board-plane">
      <div className="board">
        <div className="board-top flex items-center justify-between">
          <span className="flex items-center">
            <Mark /> Operação
          </span>
          <span className="flex items-center gap-4">
            <Bell />
            <Ellipsis />
          </span>
        </div>
        <div className="board-data">
          <div className="flex items-center justify-between">
            <strong>Atendimentos</strong>
            <span className="today">Hoje</span>
          </div>
          <svg className="curve" viewBox="0 0 256 78" fill="none">
            <defs>
              <linearGradient id="chart" x2="0" y2="1">
                <stop stopColor="#94fa62" stopOpacity=".38" />
                <stop offset="1" stopColor="#94fa62" stopOpacity="0" />
              </linearGradient>
              <path
                id="graph"
                d="M1 66Q15 62 25 54T48 52T76 46Q96 23 115 37T148 35Q161 16 179 29T211 24Q227 7 244 9"
              />
            </defs>
            <path
              stroke="#fff"
              opacity=".16"
              strokeDasharray="4 5"
              d="M0 10h256M0 38h256M0 66h256"
            />
            <path
              d="M1 66Q15 62 25 54T48 52T76 46Q96 23 115 37T148 35Q161 16 179 29T211 24Q227 7 244 9v68H1Z"
              fill="url(#chart)"
            />
            <use
              href="#graph"
              stroke="#acfa67"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="244" cy="9" r="8" fill="#acfa67" opacity=".24" />
            <circle cx="244" cy="9" r="4" fill="#acfa67" />
          </svg>
          <div className="board-row">
            <MessagesSquare /> Fila de conversas <span>03</span>
          </div>
          <div className="board-row">
            <UserRoundCheck /> Lead qualificado <Check className="status" />
          </div>
          <div className="board-row">
            <CalendarCheck2 /> Agenda <span className="status">14:00</span>
          </div>
          <div className="board-row">
            <ShoppingBag /> Pedido <Check className="status" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="device">
      <canvas className="chassis" width="440" height="706" />
      <div className="handset">
        <div className="screen">
          <div className="ios flex items-center justify-between">
            <b>9:41</b>
            <span className="island" />
            <span className="flex items-center">
              <Signal />
              <Wifi />
              <BatteryFull />
            </span>
          </div>
          <div className="chat-head flex items-center">
            <ChevronLeft />
            <div className="avatar">
              <Mark />
            </div>
            <div>
              <b>Avanço AI</b>
              <small>online</small>
            </div>
            <Video />
            <Call />
          </div>
          <div className="room">
            <span className="day">Hoje</span>
            {phone.messages.map((message, i) => (
              <div
                className={`message m${i} ${i % 2 ? "reply" : "sent"}`}
                key={message}
              >
                {message}
                <span className="stamp">
                  09:4{i < 2 ? 1 : 2} {i % 2 === 0 && <CheckCheck />}
                </span>
              </div>
            ))}
            <div className="typing">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="composer flex items-center">
            <Plus />
            <div>
              <Sticker />
            </div>
            <Camera />
            <Mic />
          </div>
          <div className="home-bar" />
        </div>
      </div>
    </div>
  );
}

function Route() {
  return (
    <svg className="route" viewBox="0 0 700 660" fill="none">
      <defs>
        <linearGradient id="trail" x1="0" x2="1" y1=".45" y2=".55">
          <stop stopColor="#96ea38" stopOpacity="0" />
          <stop offset=".21" stopColor="#97f347" />
          <stop offset=".55" stopColor="#b3ff54" />
          <stop offset="1" stopColor="#70df66" stopOpacity=".05" />
        </linearGradient>
        <path
          id="rail"
          d="M-100 500C135 489 34 138 323 91S817 119 693 368 197 694 66 538C-41 411 392 449 846 96"
        />
      </defs>
      <use href="#rail" stroke="url(#trail)" strokeWidth="2.3" />
      <use
        href="#rail"
        transform="translate(4 -13)"
        stroke="url(#trail)"
        opacity=".42"
      />
      <use
        href="#rail"
        transform="translate(9 -27)"
        stroke="url(#trail)"
        opacity=".28"
      />
      <use
        href="#rail"
        className="route-light"
        stroke="#f9ffe3"
        strokeWidth="3"
        strokeDasharray="60 2500"
      />
      <g fill="#9bf146" stroke="#fff" strokeWidth="3">
        <circle cx="71" cy="383" r="7" />
        <circle cx="653" cy="435" r="7" />
        <circle cx="483" cy="78" r="7" />
      </g>
    </svg>
  );
}

function Artwork() {
  return (
    <div className="art" aria-hidden="true">
      <Route />
      <div className="floor-shadow" />
      <Dashboard />
      <div className="availability">
        <Clock3 />
        Atendimento 24h
      </div>
      <Phone />
      <div className="event event-lead">
        <span>
          <UserRoundPlus />
        </span>
        {phone.notices[0]}
      </div>
      <div className="event event-team">
        <span>
          <Users />
        </span>
        {phone.notices[3]}
      </div>
      <div className="event event-order">
        <span>
          <ShoppingBag />
        </span>
        {phone.notices[2]}
      </div>
      <div className="event event-appointment">
        <span>
          <CalendarCheck2 />
        </span>
        <div>
          {phone.notices[1]}
          <small>Amanhã, às 14h</small>
        </div>
        <Check />
      </div>
    </div>
  );
}

export default function Mockup() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const canvas = el.querySelector("canvas")!;
    const enabled = matchMedia(
      "(min-width: 980px) and (prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let cleanup: (() => void) | undefined;
    let revision = 0;
    const update = async () => {
      cleanup?.();
      const current = ++revision;
      if (!enabled.matches || paused) return;
      try {
        const { createDevice } = await import("@/lib/device");
        if (current !== revision) return;
        const device = createDevice(canvas);
        if (!device) return;
        const surface = el.querySelector<HTMLElement>(".handset")!;
        const board = el.querySelector<HTMLElement>(".board-plane")!;
        const angles = { x: -3, y: -13 };
        const sync = () => {
          device.draw(angles.x, angles.y);
          surface.style.transform = `perspective(1800px) rotateZ(-8deg) rotateX(${angles.x}deg) rotateY(${angles.y}deg)`;
          board.style.transform = `translate(${-(angles.y + 13) * 2}px,${(angles.x + 3) * 2}px)`;
        };
        sync();
        el.dataset.webgl = "true";
        const move = (e?: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e ? (e.clientX - r.left) / r.width - 0.5 : 0;
          const y = e ? (e.clientY - r.top) / r.height - 0.5 : 0;
          gsap.to(angles, {
            x: -3 - y * 6,
            y: -13 + x * 9,
            duration: 0.65,
            ease: "power3.out",
            overwrite: true,
            onUpdate: sync,
          });
        };
        const reset = () => move();
        const release = () => {
          delete el.dataset.webgl;
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", reset);
          canvas.removeEventListener("webglcontextlost", release);
          gsap.killTweensOf(angles);
          board.style.removeProperty("transform");
          surface.style.removeProperty("transform");
          device.dispose();
          cleanup = undefined;
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", reset);
        canvas.addEventListener("webglcontextlost", release);
        cleanup = release;
      } catch {
        /* The CSS frame remains available without a GPU. */
      }
    };
    update();
    enabled.addEventListener("change", update);
    return () => {
      ++revision;
      enabled.removeEventListener("change", update);
      cleanup?.();
    };
  }, [paused]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const el = root.current!;
      if (paused) return;
      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const track = document.querySelector<HTMLElement>(".track");
          const ribbon =
            track &&
            gsap.to(track, {
              xPercent: -25,
              duration: 54,
              repeat: -1,
              ease: "none",
            });
          const scene = gsap.timeline({
            repeat: -1,
            defaults: { duration: 0.38, ease: "power3.out" },
          });
          const bubble = { y: 12, scale: 0.95, opacity: 0 };
          const pop = { y: 14, scale: 0.95, opacity: 0, duration: 0.52 };
          scene
            .set(".typing", { opacity: 0 })
            .from(".m0", bubble, 0.04)
            .from(".event-lead", pop, 0.28)
            .to(".typing", { opacity: 1, duration: 0.15 }, 0.63)
            .fromTo(
              ".typing i",
              { y: 1 },
              { y: -3, stagger: 0.1, repeat: 2, yoyo: true, duration: 0.13 },
              0.65,
            )
            .to(".typing", { opacity: 0, duration: 0.1 }, 1.4)
            .from(".m1", bubble, 1.49)
            .from(".m2", bubble, 2.68)
            .from(".m3", bubble, 3.68)
            .from(".status", { opacity: 0, x: 7, stagger: 0.12 }, 4)
            .from(".event-appointment", pop, 4.32)
            .to(
              ".message, .status, .event-appointment, .event-lead",
              { opacity: 0, y: -5, duration: 0.36, ease: "power1.inOut" },
              7.94,
            );
          // A complete first view, then the whole exchange on each subsequent cycle.
          scene.time(4.95);
          const float = gsap.to(".device", {
            y: -7,
            duration: 3.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          const drift = gsap.to(".board", {
            y: 6,
            rotation: 5,
            duration: 4.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          const light = gsap.to(".route-light", {
            strokeDashoffset: -2560,
            duration: 10,
            repeat: -1,
            ease: "none",
          });
          const tasks = gsap
            .timeline({ repeat: -1 })
            .fromTo(
              ".event-order",
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.38 },
            )
            .to(".event-order", { opacity: 0, y: -8, duration: 0.26 }, 3.85)
            .fromTo(
              ".event-team",
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.38 },
              4.15,
            )
            .to(".event-team", { opacity: 0, y: -8, duration: 0.26 }, 8.04);
          const observer = new IntersectionObserver(([entry]) => {
            [scene, float, drift, light, tasks].forEach((a) =>
              a.paused(!entry.isIntersecting),
            );
          });
          observer.observe(el);
          const ribbonObserver = new IntersectionObserver(([entry]) => {
            ribbon?.paused(!entry.isIntersecting);
          });
          if (track) ribbonObserver.observe(track);
          return () => {
            observer.disconnect();
            ribbonObserver.disconnect();
          };
        },
        el,
      );
      return () => mm.revert();
    },
    { scope: root, dependencies: [paused], revertOnUpdate: true },
  );

  return (
    <figure className="mockup" ref={root}>
      <Artwork />
      <figcaption>
        <button
          type="button"
          aria-label={
            paused ? "Reproduzir demonstração" : "Pausar demonstração"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        Demonstração
        <span className="sr-only">
          {" "}
          de atendimento. {phone.messages.join(" ")}
        </span>
      </figcaption>
    </figure>
  );
}
