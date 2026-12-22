import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Eyebrow, InkAtmosphere, SectionHeading } from "@/components/ui";
import type { HomeDictionary } from "@/lib/i18n";

/**
 * Logos live in /public/clients, on transparency, in their own brand colours.
 * `className` sizes each one by eye so they carry equal weight: the Chula file has
 * padding baked in (hence the taller box and the nudge left), the SCG one has none.
 */
const CLIENTS = [
  {
    name: "Chulalongkorn University",
    logo: "/clients/chula.png",
    width: 2590,
    height: 1018,
    className: "-ml-3 h-24 sm:h-28 xl:ml-0",
  },
  {
    name: "SCG",
    logo: "/clients/scg.png",
    width: 802,
    height: 284,
    className: "h-14 sm:h-16",
  },
];

type ClientsProps = { copy: HomeDictionary["clients"] };

/** Who has trained with us: a heading and bare logos on ink, no cards. */
export function Clients({ copy }: ClientsProps) {
  return (
    <section
      id="clients"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-cream sm:py-28"
    >
      <InkAtmosphere />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-12 px-5 sm:px-8 xl:flex-row xl:items-center xl:justify-between">
        <Reveal>
          <Eyebrow tone="dark">{copy.eyebrow}</Eyebrow>
          <SectionHeading tone="dark" title={copy.title} highlight={copy.highlight} />
        </Reveal>

        <Reveal delay={130}>
          <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
            {CLIENTS.map((client) => (
              <li key={client.name}>
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  sizes="300px"
                  className={`w-auto ${client.className}`}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
