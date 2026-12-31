export const authors: Record<
  string,
  {
    name: string;
    title: string;
    image: string;
    /** Twitter/X handle WITHOUT the leading "@" (e.g. "enesakar"). */
    twitter?: string;
    /** Full URL to a personal site/blog/profile (e.g. "https://example.com"). */
    website?: string;
  }
> = {
  leodev: {
    name: "Leo",
    title: "Guest Author",
    twitter: "leodev",
    image: "leodev.jpg",
  },
  sertug: {
    name: "Sertuğ Kaya",
    title: "VP of Customer Success @Upstash",
    image: "sertug.jpeg",
  },
  enes: {
    name: "Enes Akar",
    title: "Co-Founder @Upstash",
    twitter: "enesakar",
    image: "enes.png",
  },
  noah: {
    name: "Noah Fischer",
    title: "Software Engineer, Guest Author",
    twitter: "noahfschr",
    image: "noah.jpg",
  },
  mehmet: {
    name: "Mehmet Dogan",
    title: "Co-Founder @Upstash",
    twitter: "mmdogan",
    image: "mehmet.jpg",
  },
  oguzhan: {
    name: "Oguzhan Olguncu",
    title: "Software Engineer @Upstash",
    website: "https://ogzhanolguncu.com",
    image: "oguzhan.jpeg",
  },
  sancar: {
    name: "Sancar Koyunlu",
    title: "Senior Software Engineer @Upstash",
    image: "sancar.jpg",
  },
  geoff: {
    name: "Geoff Rich",
    title: " Svelte core team member (Guest Author)",
    website: "https://geoffrich.net/",
    image: "geoff.jpg",
  },
  rosius: {
    name: "Rosius Ndimofor",
    title: "AWS Serverless Hero (Guest Author)",
    twitter: "atehrosius",
    image: "rosius.png",
  },
  krutie: {
    name: "Krutie Patel",
    title: "NuxtJS Ambassador (Guest Author)",
    twitter: "KrutiePatel",
    image: "krutie.jpeg",
  },
  omer: {
    name: "Omer Aytac",
    title: "Full Stack Developer (Guest Author)",
    twitter: "OmerAytac_",
    image: "omer.png",
  },
  leigh: {
    name: "Leigh Halliday",
    title: "Senior Engineering Manager, Wrapbook (Guest Author)",
    website: "https://www.youtube.com/user/leighhalliday",
    image: "leigh.png",
  },
  gabriel: {
    name: "Gabriel Guy",
    title: "Head of Product, Applicaster (Guest Author)",
    twitter: "gavriguy",
    image: "gabriel.png",
  },
  sonke: {
    name: "Sönke Peters",
    title: "Full Stack Web Developer (Guest Author)",
    website: "https://www.soenkep.com/",
    image: "sonke.jpg",
  },
  kay: {
    name: "Kay Plößer",
    title: "Developer and Author (Guest Author)",
    twitter: "K4y1s",
    image: "kay.jpeg",
  },
  adem: {
    name: "Adem Ilter",
    title: "Designer @Upstash",
    twitter: "ademilter",
    image: "adem.jpg",
  },
  ilter: {
    name: "Ilter Kavlak",
    title: "Site Reliability Engineer @Upstash",
    twitter: "ilterkavlak",
    image: "ilter.png",
  },
  burak: {
    name: "Burak Yılmaz",
    title: "Site Reliability Engineer @Upstash",
    website: "https://github.com/yilmaz-burak",
    twitter: "zurakbidi",
    image: "burak.png",
  },
  andreas: {
    name: "Andreas Thomas",
    title: "Software Engineer @Upstash",
    twitter: "chronark_",
    image: "andreas.jpeg",
  },
  vedant: {
    name: "Vedant Atodaria",
    title: "Frontend Engineer (Guest Author)",
    website: "https://fish.solar/",
    image: "fish.jpeg",
  },
  nihan: {
    name: "Nihan Iman",
    title: "Software Developer (Guest Author)",
    image: "nihan2.png",
  },
  bobby: {
    name: "Bobby Iliev",
    title: "DevOps Engineer (Guest Author)",
    image: "bobby.jpg",
  },
  jake: {
    name: "Jake Lynch",
    title: "CTO, Fig (Guest Author)",
    image: "jake.jpg",
  },
  vladimir: {
    name: "Vladimir Mihailenco",
    title: "Uptrace Founder, Go-Redis Author",
    image: "vladimir.jpg",
  },
  rodney: {
    name: "Rodney Johnson",
    title: "Technical Content Writer",
    image: "rodney.jpg",
  },
  lorenzo: {
    name: "Lorenzo Noccioli",
    title: "Founder at popEating",
    image: "lorenzo.jpg",
  },
  lambros: {
    name: "Lambros Petrou",
    title: "Software Engineer at Datadog (Guest Author)",
    image: "lambros.jpg",
  },
  max: {
    name: "Maximilian Kaske",
    title: "Fullstack Developer (Guest Author)",
    twitter: "mxkaske",
    image: "max.jpg",
  },
  menelaos: {
    name: "Menelaos Kotsollaris",
    title: "Staff Software Engineer at Realtor.com (Guest Author)",
    website: "https://menelaos.dev/",
    image: "menelaos.jpeg",
  },
  enesozcan: {
    name: "Enes Ozcan",
    title: "Senior Software Engineer at Zapata Computing (Guest Author)",
    website: "https://github.com/enozcan",
    image: "enesozcan.png",
  },
  tudor: {
    name: "Tudor Zgîmbău",
    title: "Software Engineer (Guest Author)",
    website: "https://www.linkedin.com/in/tudor-zg%C3%AEmb%C4%83u-a85274234",
    image: "tudor.jpg",
  },
  chillyfish: {
    name: "Chillyfish",
    title: "Full-Stack Engineer (Guest Author)",
    twitter: "chillyfish_dev",
    image: "chillyfish.jpg",
  },
  andreaselia: {
    name: "Andreas Elia",
    title: "Full-Stack Engineer (Guest Author)",
    twitter: "digitalandreas",
    image: "andreaselia.jpeg",
  },
  bilaltahir: {
    name: "Bilal Tahir",
    title: "Front-end developer (Guest Author)",
    twitter: "deepwhitman",
    image: "bilaltahir.jpeg",
  },
  thomasCazade: {
    name: "Thomas Cazade",
    title: "Founder of fastsheet (Guest Author)",
    twitter: "TotomInc",
    image: "thomas_cazade.jpeg",
  },
  russTran: {
    name: "Russ Tran",
    title: "Frontend Engineer at JUST.engineer (Guest Author)",
    twitter: "russdevdotnet",
    image: "russ_tran.jpeg",
  },
  hosna: {
    name: "Hosna Qasmei",
    title: "Full Stack Developer (Guest Author)",
    twitter: "hqasmei",
    image: "hosna.jpeg",
  },
  fahreddin: {
    name: "Fahreddin Ozcan",
    title: "Software Engineer @Upstash",
    twitter: "f4xreddin",
    website: "https://github.com/fahreddinozcan",
    image: "fahreddin.jpg",
  },
  rishi: {
    name: "Rishi Raj Jain",
    title: "Founder of LaunchFa.st (Guest Author)",
    image: "rishi.jpeg",
  },
  pau_kraft: {
    name: "Pau Kraft",
    title: "Founder of AI Inbx (Guest Author)",
    twitter: "paukraft",
    image: "pau_kraft.jpg",
  },
  jaydeep: {
    name: "Jaydeep Das",
    title: "Software Developer (Guest Author)",
    image: "jaydeep.jpeg",
  },
  chris: {
    name: "Chris Jayden",
    title: "Software Engineer (Guest Author)",
    image: "chris.jpg",
  },
  anshuman: {
    name: "Anshuman Bhardwaj",
    title: "Founder @docsly (Guest Author)",
    image: "anshuman.png",
  },
  anish: {
    name: "Anish Pallati",
    title: "Software Developer (Guest Author)",
    image: "anish.jpeg",
  },
  cameron: {
    name: "Cameron Youngblood",
    title: "Software Developer (Guest Author)",
    image: "cameron.jpeg",
  },
  asim: {
    name: "Asim Hafeez",
    title: "Software Developer (Guest Author)",
    image: "asim.jpeg",
  },
  brace: {
    name: "Brace Sproul",
    title: "Software Developer (Guest Author)",
    image: "brace.jpeg",
  },
  ruben: {
    name: "Ruben de Groot",
    title: "Software Developer (Guest Author)",
    image: "ruben.jpeg",
  },
  meshan: {
    name: "Meshan Khosla",
    title: "Software Engineer",
    image: "meshan.png",
  },
  murillo: {
    name: "Murillo de Miranda",
    title: "Software Developer (Guest Author)",
    image: "murillo.png",
  },
  yusuf: {
    name: "Yusuf",
    title: "Software Engineer @Upstash",
    twitter: "ytkimirti",
    image: "yusuf.jpg",
  },
  valon: {
    name: "Valon Januzaj",
    title: "Software Developer (Guest Author)",
    image: "valon.png",
  },
  mahesh: {
    name: "Mahesh Saini",
    title: "Software Developer (Guest Author)",
    image: "mahesh.jpeg",
  },
  eray: {
    name: "Eray Eroglu",
    title: "Software Developer (Guest Author)",
    image: "eray.jpeg",
  },
  oguzhantasimaz: {
    name: "Oguzhan Tasimaz",
    title: "Software Engineer",
    website: "https://oguzhantasimaz.com",
    image: "oguzhantasimaz.png",
  },
  brighton: {
    name: "Brighton Mboya",
    title: "Software Engineer (Guest Author)",
    twitter: "brightonmboya",
    image: "brighton.jpg",
  },
  bcelik: {
    name: "Batuhan Celik",
    title: "Software Developer (Guest Author)",
    website: "https://github.com/mbatuhancelik",
    image: "bcelik.jpeg",
  },
  arda: {
    name: "Cahid Arda Oz",
    title: "Software Engineer @Upstash",
    twitter: "cahidarda",
    website: "https://cahidarda.github.io/",
    image: "arda.png",
  },
  steventey: {
    name: "Steven Tey",
    title: "Founder & CEO @Dub",
    twitter: "steventey",
    website: "https://steventey.com/",
    image: "steventey.jpg",
  },
  anthony: {
    name: "Anthony Accomazzo",
    title: "Co-founder @ Sequin",
    website: "https://sequin.io/",
    image: "acco.jpg",
  },
  kaanguneyli: {
    name: "Bilge Kaan Güneyli",
    title: "Software Developer (Guest Author)",
    website: "https://github.com/kaanguneyli",
    image: "kaanguneyli.jpg",
  },
  merlin: {
    name: "Merlin Carter",
    title: "Developer Educator (Guest Author)",
    website: "https://www.linkedin.com/in/merlin-carter-bb303ab2/",
    image: "merlin.png",
  },
  amit: {
    name: "Amit Mirgal",
    title: "Software Engineer (Guest Author)",
    image: "amit.jpeg",
  },
  malte: {
    name: "Malte Ubl",
    title: "CTO @ Vercel (Guest Author)",
    image: "malte.jpeg",
  },
  cole: {
    name: "Cole Gottdank",
    title: "Co-Founder @ Helicone (Guest Author)",
    website: "https://helicone.ai",
    image: "cole.jpeg",
  },
  abdullahenes: {
    name: "Abdullah Enes Gules",
    title: "Software Engineer @Context7",
    twitter: "abdushbag",
    website: "https://enesgules.com",
    image: "abdullahenes.png",
  },
  ibrahim: {
    name: "Ibrahim Gurses",
    title: "Software Engineer @Peaka (Guest Author)",
    twitter: "ibrahimgrses",
    image: "ibrahim.png",
  },
  metin: {
    name: "Metin Dumandag",
    title: "Software Engineer @Upstash",
    image: "metin.jpg",
  },
  terryzhang: {
    name: "Terry Zhang",
    title: "Founder&CEO @llamagen.ai (Guest Author)",
    twitter: "terrychinaz",
    image: "terryzhang.png",
  },
  yunus: {
    name: "Yunus Emre Ozdemir",
    title: "Software Engineer @Upstash",
    website: "https://github.com/yunusemreozdemir",
    image: "yunus.jpg",
  },
  evans: {
    name: "Evansso",
    title: "Software Developer - Guest Author",
    twitter: "evansso_",
    image: "evans.jpg",
  },
  mehmetemin: {
    name: "Mehmet Emin Atak",
    title: "Software Developer - Guest Author",
    image: "mehmet-emin.jpg",
  },
  josh: {
    name: "Josh",
    title: "DevRel @Upstash",
    image: "josh.png",
  },
  shannon: {
    name: "Shannon Rumsey",
    title: "Engineer @Context7",
    image: "shannon.jpeg",
  },
  jorge: {
    name: "Jorge Lapa",
    title: "Software Engineer @Upstash",
    image: "jorge.png",
  },
  mehmettokgoz: {
    name: "Mehmet Tokgöz",
    title: "Software Engineer @Upstash",
    image: "mehmettokgoz.jpg",
  },
  elifnur: {
    name: "Elif Nur Deniz",
    title: "Software Developer - Guest Author",
    image: "elifnur.jpeg",
  },
  omerfaruq: {
    name: "Ömer Faruk Bayram",
    title: "Software Developer - Guest Author",
    image: "omerfaruq.jpg",
  },
  akif: {
    name: "Muhammed Akif Kaya",
    title: "Software Developer - Guest Author",
    image: "akif.jpeg",
  },
  alitarik: {
    name: "Ali Tarık Şahin",
    title: "Software Engineer @Upstash",
    image: "alitarik.jpeg",
  },
  mtahasylmz: {
    name: "Mustafa Taha Söylemez",
    title: "Software Developer - Guest Author",
    image: "mtahasylmz.jpeg",
  },
  adamskjervold: {
    name: "Adam Skjervold",
    title: "Founder @Streamlined",
    image: "adamskjervold.png",
  },
  dominik: {
    name: "Dominik Koch",
    title: "Founder of Notra (Guest Author)",
    twitter: "dominikkoch",
    image: "dominik.jpeg",
  },
  ramazan: {
    name: "Ramazan Onur Acar",
    title: "Software Engineer @Upstash",
    image: "ramazan.jpeg",
  },
  ozan: {
    name: "Ozan Kilic",
    title: "Support Manager @Upstash",
    image: "ozan.jpg",
  },
  aryan: {
    name: "Aryan Chaurasia",
    title: "Founding Engineer @House of Edtech (Guest Author)",
    twitter: "thehungrybird_",
    website: "https://aryn.tech/",
    image: "aryan.png",
  },
};

/**
 * Best-effort canonical URL for an author, used for SEO metadata and
 * structured data. Prefers a personal website, then falls back to the
 * author's Twitter/X profile.
 */
export function authorUrl(author: {
  twitter?: string;
  website?: string;
}): string | undefined {
  if (author.website) return author.website;
  if (author.twitter) return `https://x.com/${author.twitter}`;
  return undefined;
}
