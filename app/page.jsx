import Image from "next/image";
import Reveal from "./Reveal";

const GRAYSCALE = true;

const blocks = [
  {
    image: "/images/photodelui.jpg",
    alt: "Precious",
    title: "Tu comptes énormément pour moi.",
    paragraphs: [
      "Ce que je ressens pour toi est sincère et aucune situation que nous traversons ne peut changer la place que tu occupes dans mon cœur.",
      "Même lorsque les choses sont compliquées, même lorsque nous ne sommes pas sur la même longueur d'onde, mon amour pour toi ne peut pas disparaître.",
      "Tu es quelqu'un dont la présence dans ma vie m'est précieuse et je ne voudrais jamais que les difficultés qu'on traverse te fassent douter de cela.",
      "P.S. : J'aime trop cette photo. C'est maintenant ma photo préférée de toi.",
    ],
  },
  {
    image: "/images/photodeluibisoussurmamain.jpg",
    alt: "Precious qui embrasse ma main",
    title: "Tu me manques et le « nous » aussi.",
    paragraphs: [
      "Je crois que ce qui me manque le plus, ce n'est pas seulement de te parler, mais c'est aussi tout ce qui vient avec nous. Nos petites habitudes, nos conversations, cette sensation de savoir que j'ai quelqu'un avec qui partager mes journées.",
      "Ces derniers jours ont été parmi les plus difficiles depuis le début de notre relation, et cette distance émotionnelle n'est pas du tout facile.",
      "Tu me manques beaucoup, bébé !",
    ],
  },
  {
    image: "/images/photodenosmains.jpg",
    alt: "Nos mains réunies",
    title: "J'espère que ça te fera plaisir.",
    paragraphs: [
      "Je ne sais pas si tu as forcément envie de recevoir ce genre de petite attention en ce moment, ni dans quel état d'esprit tu es en lisant ces mots. Mais j'avais envie de faire quelque chose pour toi parce que tu me manques.",
      "J'espère que ce petit website te fera plaisir, qu'il te donnera au moins un petit sourire et te rappellera qu'il y a quelqu'un qui pense très fort à toi.",
      "C'est sûr que ça ne sera pas parfait vu que je n'ai pas toute ma tête là maintenant, mais j'espère que tu vas aimer quand même.",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* HERO */}
      <section className="hero-section flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <span className="hero-ornament" aria-hidden="true">
          <span />
          <span className="hero-ornament-mark">✦</span>
          <span />
        </span>

        <Reveal>
          <p className="hero-kicker mb-6 text-lg font-bold uppercase tracking-[0.18em] text-black md:text-xl md:tracking-[0.4em]">
            Quelques mots juste pour toi,
          </p>
        </Reveal>

        <Reveal delay={500} className="mt-10 max-w-xl">
          <p className="hero-copy text-base leading-relaxed text-neutral-800 md:text-lg">
            Honnêtement, je n'avais pas vraiment envie de travailler aujourd'hui,
            mais j'avais envie de coder. Alors je me suis dit que j'allais en profiter pour te
            faire un petit truc parce que tu me manques beaucoup.
          </p>
        </Reveal>

        <div className="scroll-hint absolute bottom-8 text-2xl" aria-hidden="true">
          ↓
        </div>
      </section>

      {/* BLOCS TEXTE + IMAGE */}
      {blocks.map((block, i) => {
        const reverse = i % 2 === 1;
        return (
          <section
            key={block.title}
            className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-20 md:py-28"
          >
            <Reveal className={reverse ? "md:order-2" : ""}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src={block.image}
                  alt={block.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover ${GRAYSCALE ? "grayscale" : ""}`}
                />
              </div>
            </Reveal>

            <Reveal delay={200} className={reverse ? "md:order-1" : ""}>
              <h2 className="font-[family-name:var(--font-serif)] text-3xl leading-snug md:text-5xl">
                {block.title}
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-800 md:text-lg">
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </section>
        );
      })}

      {/* FIN */}
      <section className="flex flex-col items-center px-6 py-28 text-center md:py-40">
        <Reveal>
          <p className="font-[family-name:var(--font-serif)] text-4xl md:text-6xl">
            I LOVE YOU PRECIOUS
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-10">
          <p className="mt-4 text-xl" aria-hidden="true">
            ♥
          </p>
        </Reveal>
      </section>
    </main>
  );
}
