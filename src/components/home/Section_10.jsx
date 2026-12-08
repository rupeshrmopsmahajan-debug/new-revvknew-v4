import { Reveal } from '../ui/Reveal';
import { ShaderBackground } from './ShaderBackground';
import { Section_11 } from './Section_11';
import { Section_12 } from './Section_12';

function ShaderBanner({ eyebrow, text }) {
  return (
    <section
      aria-label={eyebrow}
      className="relative isolate h-[45vh] w-full overflow-hidden md:h-[65vh]"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <Reveal effect="aperture" className="h-full w-full">
          <ShaderBackground className="block h-full w-full" />
        </Reveal>
      </div>

      <div className="content-container relative z-20 flex h-full items-end pb-8 md:pb-14">
        <div className="max-w-2xl text-white">
          <p className="section-eyebrow mb-3 text-white/80">{eyebrow}</p>
          <p className="text-[clamp(1.5rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance">
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Section_10() {
  return (
    <div className="bg-background text-foreground">
      <Section_12 />

      <ShaderBanner
        eyebrow="Our approach"
        text="Better data, cleaner sending and honest reporting. That is what turns outbound into pipeline."
      />

      <Section_11 />
    </div>
  );
}
