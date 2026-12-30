const GITHUB = "https://github.com/dzenanramic";

type Project = {
  title: string;
  desc: string;
  tech: string;
  url?: string;
  code?: string; // name of a public GitHub repository
};

const sections: { heading: string; projects: Project[] }[] = [
  {
    heading: "Aplikacije",
    projects: [
      {
        title: "Štreber",
        url: "https://streber.dzelog.com",
        desc: "Aplikacija za učenje medicine s karticama i pitanjima uz pomoć AI-a. Pristup samo uz pozivnicu.",
        tech: "Python, FastAPI, PostgreSQL, pgvector",
      },
      {
        title: "Job Assistant",
        code: "job-assistant",
        desc: "Chrome ekstenzija koja poredi oglas za posao s vašim CV-em i daje ocjenu, prednosti i nedostatke.",
        tech: "Python, FastAPI, Chrome Extension, LLM",
      },
      {
        title: "Ispiti",
        url: "https://ispiti-eta.vercel.app",
        desc: "Platforma za kvizove uživo u učionici, s uvozom pitanja pomoću AI-a.",
        tech: "Next.js, TypeScript, PostgreSQL",
      },
      {
        title: "Moj Friz",
        url: "https://friz.dzelog.com",
        desc: "Digitalni rokovnik za rezervacije termina u frizerskom salonu. Pilot verzija.",
        tech: "TypeScript, Python, PostgreSQL",
      },
      {
        title: "Pazi! Ispit",
        url: "https://pazi-ispit-web.vercel.app",
        code: "pazi-ispit-web",
        desc: "Odbrojavanje do ispita i štoperica za učenje. Radi i bez interneta.",
        tech: "TypeScript, PWA",
      },
      {
        title: "My Wardrobe",
        url: "https://my-wardrobe1.vercel.app/",
        code: "my-wardrobe",
        desc: "Učitajte svoju odjeću, uklonite pozadinu i digitalno kombinujte outfite.",
        tech: "TypeScript",
      },
      {
        title: "Halal Zagreb",
        url: "https://halal-zagreb.vercel.app",
        code: "halal-zagreb",
        desc: "Pretraga halal-certificiranih lokacija u Zagrebu i okolici.",
        tech: "TypeScript",
      },
      {
        title: "Kako klanjati",
        url: "https://kako-klanjati.vercel.app/",
        code: "kako-klanjati",
        desc: "Za one koji žele naučiti klanjati: abdest, namazi, Fatiha i kratke sure.",
        tech: "TypeScript",
      },
      {
        title: "Vaktovrijeme",
        url: "https://vaktovrijeme.vercel.app/",
        code: "vaktovrijeme",
        desc: "Namaska vremena i vremenska prognoza za odabrani grad.",
        tech: "TypeScript",
      },
      {
        title: "Ramazansko odbrojavanje",
        url: "https://ramadan-countdown-two.vercel.app",
        code: "ramadan-countdown",
        desc: "Odbrojavanje do ramazana za Bosnu i Hercegovinu.",
        tech: "HTML, CSS, JavaScript",
      },
    ],
  },
  {
    heading: "Web stranice",
    projects: [
      {
        title: "Džemat Landsberg am Lech",
        url: "https://medzlis-bl.vercel.app/",
        code: "medzlis-bl",
        desc: "Stranica Islamske zajednice Bošnjaka u Landsbergu, s događajima i plaćanjem putem PayPala.",
        tech: "Next.js, TypeScript",
      },
      {
        title: "Musafir Banja Luka",
        url: "https://musafir-bl.vercel.app/?page=home",
        code: "musafir-bl",
        desc: "Vodič za putnike: hrana pogodna za muslimane, mjesta za obilazak i namaz.",
        tech: "HTML, JavaScript",
      },
      {
        title: "DžanAjla Studio",
        url: "https://dzanajla.vercel.app",
        code: "dzanajla",
        desc: "Web shop ručnih radova s narudžbama putem emaila.",
        tech: "Next.js, Supabase",
      },
      {
        title: "Light&ConsulITing",
        url: "https://my-app-eight-kohl-38.vercel.app",
        desc: "Stranica za planiranje rasvjete i izradu web aplikacija.",
        tech: "TypeScript",
      },
      {
        title: "T&T Online Trade",
        url: "https://ttonlinetrade.vercel.app",
        code: "ttonlinetrade",
        desc: "Stranica trgovine auto opremom.",
        tech: "TypeScript",
      },
      {
        title: "DEA Steel",
        url: "https://dea-steel.vercel.app/",
        code: "dea-steel",
        desc: "Stranica firme za čelične konstrukcije.",
        tech: "React, Vite",
      },
      {
        title: "Majstor Elvir",
        url: "https://handyman-seven-xi.vercel.app/",
        code: "handyman",
        desc: "Stranica za majstorske usluge.",
        tech: "React, Vite",
      },
      {
        title: "Sač — pite pod sačem",
        url: "https://pite-pod-sacem.vercel.app/",
        desc: "Stranica buregdžinice.",
        tech: "Web",
      },
    ],
  },
];

const skills = [
  "JavaScript", "TypeScript", "Python", "C/C++", "React", "Next.js",
  "SolidJS", "Node.js", "FastAPI", "PostgreSQL", "Docker", "MQTT",
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#f4ecd8] text-gray-900 p-8 font-mono">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center tracking-wide border-b-4 border-gray-800 pb-4">
          Portfolio – Dženan Ramić
        </h1>
        <p className="text-lg text-center text-gray-700 mb-4">
          Programer iz Banje Luke. Pravim praktične web aplikacije, stranice i
          alate.
        </p>
        <ul className="flex flex-wrap justify-center gap-2 mb-12">
          {skills.map((skill) => (
            <li key={skill} className="border-2 border-gray-800 rounded px-2 text-sm">
              {skill}
            </li>
          ))}
        </ul>

        {sections.map((section) => (
          <section key={section.heading} className="mb-12">
            <h2 className="text-3xl font-bold mb-6">{section.heading}</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {section.projects.map((project) => (
                <div
                  key={project.title}
                  className="bg-[#fffdf5] p-6 rounded-lg border-2 border-gray-800 shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000] transition-shadow flex flex-col"
                >
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed flex-grow">
                    {project.desc}
                  </p>
                  <p className="text-sm text-gray-600 mb-4">{project.tech}</p>
                  <div className="border-t-2 border-gray-800 pt-4 flex flex-wrap gap-x-5 font-semibold">
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        Posjeti →
                      </a>
                    )}
                    {project.code && (
                      <a href={`${GITHUB}/${project.code}`} target="_blank" rel="noopener noreferrer">
                        Kod →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Kontakt sekcija */}
      <div className="max-w-5xl mx-auto mt-16 text-center border-t-2 border-gray-800 pt-8">
        <h2 className="text-2xl font-bold mb-4">Kontakt</h2>
        <p className="mb-2">
          <a
            href="tel:+38766129230"
            className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
          >
            📞 +387 66 129 230
          </a>
        </p>
        <p>
          <a
            href="mailto:dzenan.ramic1210@gmail.com"
            className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
          >
            ✉️ dzenan.ramic1210@gmail.com
          </a>
        </p>
        <p className="mt-2">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
          >
            github.com/dzenanramic
          </a>
        </p>
      </div>
    </main>
  );
}
