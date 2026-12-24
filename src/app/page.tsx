import { Play, ShieldCheck } from "lucide-react";
import { Contact, Logo } from "@/components/Brand";
import Header from "@/components/Header";
import Mockup from "@/components/Mockup";
import { intro, services, closing } from "@/content";
import { email, navigation } from "@/config";
import Sections from "@/components/Sections";
import Motion from "@/components/Motion";

function Hero() {
  const [first, second, third, hours] = intro.title;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="intro">
          <p className="hero-label">
            <i />
            {intro.label}
          </p>
          <h1 id="hero-title">
            <span>{first} </span>
            <span>{second} </span>
            <span>
              {third}{" "}
              <em>
                {hours}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 290 24"
                  preserveAspectRatio="none"
                >
                  <path d="M3 20C62 2 211-5 286 10Q293 12 284 14C206 9 108 13 3 23Q0 23 3 20Z" />
                </svg>
              </em>
            </span>
          </h1>
          <p className="hero-description">{intro.description}</p>
          <div className="actions flex items-center">
            <Contact>{intro.diagnostic}</Contact>
            <a className="see-demo" href="#segmentos">
              <Play />
              {intro.demo}
            </a>
          </div>
          <small className="note inline-flex items-center">
            <ShieldCheck />
            {intro.note}
          </small>
        </div>
        <Mockup />
      </div>
    </section>
  );
}

function Ribbon() {
  return (
    <div className="ribbon">
      <div className="track flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy !== 0}
            className="flex items-center"
          >
            {services.map((item) => (
              <span key={item}>
                {item}
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M10 0V20M0 10H20M3 3L17 17M3 17L17 3"
                    stroke="currentColor"
                    strokeWidth="2.8"
                  />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div id="inicio" />
      <Header />
      <main id="conteudo">
        <Hero />
        <Ribbon />
        <Sections />
      </main>
      <footer>
        <div className="wrap">
          <div className="foot-row">
            <div>
              <Logo />
              <p>{closing.footer}</p>
            </div>
            <nav aria-label="Rodapé">
              {navigation.map(([label, url]) => (
                <a key={url} href={url}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="foot-contact">
              {email && <a href={`mailto:${email}`}>{email}</a>}
              <Contact variant="footer">WhatsApp</Contact>
            </div>
          </div>
          <div className="copyright">
            © {new Date().getFullYear()} Avanço AI. Todos os direitos
            reservados.
          </div>
        </div>
      </footer>
      <Motion />
    </>
  );
}
