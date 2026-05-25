export interface Project {
  num: string;
  cat: string;
  name: string;
  desc: string;
  github: string;
  link: string;
  images: {
    left1: string;
    left2: string;
    right: string;
  };
}

export const projects: Project[] = [
  {
    num: "01",
    cat: "(Cliente)",
    name: "TecnoDeposit",
    desc: "La fine dei fogli di calcolo infiniti. Un ecosistema web che trasforma la gestione dei materiali in un'esperienza fluida, veloce e a prova di errore.",
    github: "https://github.com/KekkoCoppola/TecnoDeposit-Preview",
    link: "https://tecnodeposit.it",
    images: {
      left1: "assets/TecnoDeposit/TecnoDepositLogo.png",
      left2: "assets/TecnoDeposit/Mobile.mp4",
      right: "assets/TecnoDeposit/SitoQuadrato.mp4",
    }
  },
  {
    num: "02",
    cat: "(Universitario)",
    name: "Sintonia",
    desc: "Trasformiamo la cura psicologica da reattiva a predittiva, usando algoritmi intelligenti e supporto continuo per non lasciare mai solo chi ha chiesto aiuto.",
    github: "https://github.com/KekkoCoppola/SINTONIA",
    link: "https://sintonia-app.netlify.app/",
    images: {
      left1: "assets/Sintonia/SintoniaLogo.png",
      left2: "assets/Sintonia/Mobile.png",
      right: "assets/Sintonia/SitoQuadrato.png",
    }
  },
  {
    num: "03",
    cat: "(Universitario)",
    name: "Italicious",
    desc: "Portiamo l'Italia più autentica nel futuro digitale: una piattaforma e-commerce dove ogni prodotto racconta una storia di tradizione, eccellenza e passione.",
    github: "https://github.com/KekkoCoppola/Italicious",
    link: "https://kekkocoppola.github.io/Italicious/",
    images: {
      left1: "assets/Italicious/ItaliciousLogo.png",
      left2: "assets/Italicious/Mobile.mp4",
      right: "assets/Italicious/SitoQuadrato.mp4",
    }
  },
  {
    num: "04",
    cat: "(Personale)",
    name: "Cloto AI",
    desc: "Il tuo futuro professionale è un filo prezioso: ho creato Cloto, l'assistente AI ispirato alla mitologia greca che tesse le deine esperienze per trasformarle nel CV perfetto.",
    github: "https://github.com/KekkoCoppola/Cloto",
    link: "https://github.com/KekkoCoppola/Cloto/",
    images: {
      left1: "assets/Cloto/Cloto.png",
      left2: "assets/Cloto/Mobile.png",
      right: "assets/Cloto/Sito.png",
    }
  },
  {
    num: "05",
    cat: "(Universitario)",
    name: "DealHunter",
    desc: "Un algoritmo predittivo nato per dominare il mercato dell'usato tech: calcola il valore reale di qualsiasi smartphone e mappa i trend di prezzo per massimizzare il tuo guadagno.",
    github: "https://github.com/KekkoCoppola/DealHunter",
    link: "https://kekkocoppola.github.io/DealHunter/",
    images: {
      left1: "assets/DealHunter/DealHunter.png",
      left2: "assets/DealHunter/Mobile.mp4",
      right: "assets/DealHunter/Sito.mp4"
    }
  },
  {
    num: "06",
    cat: "(Personale)",
    name: "SmartPanda",
    desc: "Sto hackerando e digitalizzando una vecchia Panda per renderla completamente connessa. Un'avventura open-source in corso d'opera per portare il futuro nell'abitacolo di ieri.",
    github: "https://github.com/KekkoCoppola/SmartPanda",
    link: "https://github.com/KekkoCoppola/SmartPanda",
    images: {
      left1: "assets/SmartPanda/logoApp.png",
      left2: "assets/SmartPanda/Mobile.png",
      right: "assets/SmartPanda/Panda.png"
    }
  },
  {
    num: "07",
    cat: "(Universitario)",
    name: "ZenPlanner AI",
    desc: "L'ansia da studio sta logorando un'intera generazione: ZenPlanner è un'agenda intelligente con AI che combatte il burnout, adattando i tuoi piani ai tuoi reali cali di energia e stress.",
    github: "https://github.com/KekkoCoppola/ZenPlanner",
    link: "https://kekkocoppola.github.io/ZenPlanner/",
    images: {
      left1: "assets/ZenPlanner/ZenPlannerLogo.png",
      left2: "assets/ZenPlanner/Mobile.mp4",
      right: "assets/ZenPlanner/SitoQuadrato.mp4"
    }
  },
  {
    num: "08",
    cat: "(Personale)",
    name: "Bouncical",
    desc: "Ho tradotto la fisica in musica: Bouncical è il mio sandbox ipnotico dove ogni geometria che disegni diventa uno strumento e ogni rimbalzo di sfera genera una nota ASMR.",
    github: "https://github.com/KekkoCoppola/Bouncical",
    link: "https://kekkocoppola.github.io/Bouncical",
    images: {
      left1: "assets/Bouncical/logo.png",
      left2: "assets/Bouncical/Mobile.mp4",
      right: "assets/Bouncical/SitoQuadrato.mp4"
    }
  }
];

export interface Education {
  year: string;
  school: string;
  degree: string;
  desc: string;
  grade?: string;
}

export const educationData: Education[] = [
  {
    year: "2023 - Presente",
    school: "Università degli Studi di Salerno",
    degree: "Laurea Triennale in Informatica",
    desc: "Studio approfondito di algoritmi, strutture dati, progettazione software, basi di dati e sviluppo web, con focus su tecnologie moderne e programmazione orientata agli oggetti."
  },
  {
    year: "2018 - 2023",
    school: "ITIS Ettore Majorana",
    degree: "Diploma in Informatica e Telecomunicazioni - Spec. Telecomunicazioni",
    desc: "Studio approfondito di architetture di rete, programmazione di sistemi, protocolli di comunicazione e gestione della sicurezza informatica.",
    grade: "100/100"
  }
];

export interface Service {
  num: string;
  name: string;
  desc: string;
}

export const services: Service[] = [
  {
    num: "01",
    name: "Full-Stack Web Development",
    desc: "Progettazione e sviluppo di ecosistemi web completi ed enterprise, dalla logica di backend all'interfaccia utente, utilizzando tecnologie moderne come Java, Jakarta EE, React, Node.js e TypeScript."
  },
  {
    num: "02",
    name: "AI & Machine Learning Implementation",
    desc: "Sviluppo e implementazione di modelli predittivi e prototipi intelligenti in Python, dall'analisi dei dati all'ottimizzazione di processi complessi tramite architetture neuro-simboliche."
  },
  {
    num: "03",
    name: "Linux System Administration & Self-Hosting",
    desc: "Configurazione, manutenzione e gestione dell'infrastruttura server in ambiente Linux Ubuntu, garantendo il deployment continuo e la disponibilità delle applicazioni in produzione."
  },
  {
    num: "04",
    name: "IoT & Hardware Reverse Engineering",
    desc: "Analisi di sistemi hardware esistenti e sviluppo di soluzioni IoT su misura per trasformare e connettere dispositivi tradizionali in sistemi smart e integrati."
  },
  {
    num: "05",
    name: "Software Engineering & Project Management",
    desc: "Gestione dell'intero ciclo di vita del software, dall'analisi dei requisiti tecnici e pianificazione dell'architettura fino al coordinamento di progetti digitali complessi, orientati al risultato aziendale."
  },

];

export interface Certification {
  name: string;
  issuer: string;
  badge: string;
  /**
   * URL esterno (es. Credly) oppure percorso relativo a un PDF in public/
   * (es. "badges/mia-cert.pdf"). I PDF vengono aperti direttamente nel browser.
   */
  link?: string;
}

export const certifications: Certification[] = [
  {
    name: "Google AI Professional Certificate",
    issuer: "Google",
    badge: "badges/google-ai-professional-certificate.png",
    link: "https://www.credly.com/badges/40f0da5e-cdf0-4eb8-88d7-a7d744eb1560/public_url"
  },
  {
    name: "Develop AI-powered Prototypes in Google AI Studio",
    issuer: "Google Cloud",
    badge: "badges/Develop-Ai-powered-prototypes-in-google-ai-studio.png",
    link: "https://www.skills.google/public_profiles/90a3c579-7495-49db-a573-89e97664b31f/badges/24308861"
  },
  {
    name: "Cloud Code in Action",
    issuer: "Anthropic",
    badge: "badges/ClaudeCodeInAction.png",
    link: "https://verify.skilljar.com/c/8otexij7vgpb"
  },
  {
    name: "Google Challenge Campania 2026",
    issuer: "Google for Education",
    badge: "badges/GoogleChallenge.png",
    link: "badges/googleChallengeCampania2026.pdf"
  }
];
