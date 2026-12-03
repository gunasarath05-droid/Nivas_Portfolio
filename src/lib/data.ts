const CDN = "https://mir-s3-cdn-cf.behance.net";
const mod = (id: string) => `${CDN}/project_modules/max_1200/${id}.jpg`;
const big = (file: string) => `${CDN}/project_modules/1400/${file}`;
const cover = (file: string) => `${CDN}/projects/max_808_webp/${file}`;

export const profile = {
  name: "Nivas M",
  role: "Graphic Designer",
  location: "Tamil Nadu, India",
  email: "Nivasomurugan@gmail.com",
  phone: "+91 70928 41519",
  phoneHref: "tel:+917092841519",
  behance: "https://www.behance.net/Nivas2014",
  summary:
    "Creative and detail-oriented graphic designer with a strong foundation in visual design principles, typography, colour theory and branding. I design for digital and print, turning ideas into visuals that stay true to the brand.",
};

export type Category = "Social" | "Branding" | "Photography";

export type Piece = { src: string; title?: string; href?: string };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  tools: string[];
  year: string;
  blurb: string;
  description: string;
  behance: string;
  cover: string;
  pieces: Piece[];
};

export const projects: Project[] = [
  {
    slug: "social-media-design",
    title: "Social Media Design",
    category: "Social",
    tools: ["Photoshop"],
    year: "2026",
    blurb: "Scroll-stopping posts and campaign creatives built on bold type and strong colour.",
    description:
      "A set of social media creatives designed to stop the scroll: clear hierarchy, confident typography and colour that holds the brand together across every post in the feed.",
    behance: "https://www.behance.net/gallery/255137937/SOCIAL-MEDIA-DESIGN",
    cover: cover("ef7500255137937.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
    pieces: [
      "e0e606255137937.6a97d58a64121", "070270255137937.6a97d58a65204", "171067255137937.6a97d58a65a8b",
      "818744255137937.6a97d58a64d51", "68afc5255137937.6a97d58a6455f", "d53c85255137937.6a97d58a649a8",
      "220ddf255137937.6a97d58a6561e", "f9c47f255137937.6a9bc6f541bf4", "4621f2255137937.6a9bc6f542323",
      "c24794255137937.6a9bc6f541f93",
    ].map((id) => ({ src: mod(id) })),
  },
  {
    slug: "design-portfolio",
    title: "Design Portfolio",
    category: "Branding",
    tools: ["Illustrator", "Photoshop"],
    year: "2026",
    blurb: "Logos, brand identities, packaging and photo manipulation in one book of work.",
    description:
      "A collected book of work: logo design and logo branding, package design and package branding in Illustrator, alongside photo manipulation and retouching in Photoshop.",
    behance: "https://www.behance.net/gallery/254107605/Porffolio",
    cover: cover("1be837254107605.Y3JvcCw5NTg5LDc1MDEsMTg3NSww.jpg"),
    pieces: [
      "478933254107605.6a7acd218a16a", "509a27254107605.6a7acd218a5c2", "117f62254107605.6a7acd218aa4a",
      "dad995254107605.6a7acd218ae7b", "54b779254107605.6a7acd218b2a7", "35e29d254107605.6a7acd218b65d",
      "fc7a2f254107605.6a7acd218ba8b", "8bc6c9254107605.6a7acd218bffa", "9d6af9254107605.6a7acd218c49f",
      "8f3984254107605.6a7acd218c8b4", "1967f8254107605.6a7acd218ccf6", "130ec7254107605.6a7acd218d179",
      "3dd42a254107605.6a7acd218d5e6", "7f2d6a254107605.6a7acd218d9c9", "2ebef9254107605.6a7acd218ddaa",
      "b8c54e254107605.6a7acd218e1a3", "55847e254107605.6a7acd218e5f3", "e400c9254107605.6a7acd218ea13",
      "06dda8254107605.6a7acd218edf2", "927ab5254107605.6a7acd218f1d7", "416ee1254107605.6a7acd218f6a9",
      "5c72dc254107605.6a7acd218fab2",
    ].map((id) => ({ src: mod(id) })),
  },
  {
    slug: "photography",
    title: "Photography",
    category: "Photography",
    tools: ["Camera", "Photoshop"],
    year: "2022–23",
    blurb: "Portraits and series shot and finished by hand, from first frame to final grade.",
    description:
      "Eight photography projects: portraits and short series, shot, retouched and colour-graded. Each frame links to its project on Behance.",
    behance: "https://www.behance.net/Nivas2014",
    cover: cover("d95c8a160245273.63b053437982f.png"),
    pieces: [
      { title: "Project 9", href: "https://www.behance.net/gallery/160245351/project-9", src: big("02c7bf160245351.63b053d113fff.jpg") },
      { title: "Shivan", href: "https://www.behance.net/gallery/160245273/Shivan", src: big("94d4ab160245273.63b05343d9e9e.jpg") },
      { title: "Photography I", href: "https://www.behance.net/gallery/160245319/photography", src: mod("7c7024160245319.63b0539a2a302") },
      { title: "Photography II", href: "https://www.behance.net/gallery/160245299/photography", src: big("6ad853160245299.63b05378d06f5.jpg") },
      { title: "Series 06", href: "https://www.behance.net/gallery/158847861/photography-s6", src: big("f87973158847861.6392fa21a0d24.jpg") },
      { title: "Series 04", href: "https://www.behance.net/gallery/158847789/photography-s4", src: big("a6bc3d158847789.6392f9e126345.jpg") },
      { title: "Series 03", href: "https://www.behance.net/gallery/158847743/photography-s3", src: big("788e1f158847743.6392f9b7b5e84.jpg") },
      { title: "Series 01", href: "https://www.behance.net/gallery/158847675/photography-s1", src: mod("265974158847675.6392f97293e83") },
    ],
  },
];

export const photoThumbs = [
  cover("ec1caa160245351.63b053d0afd91.png"),
  cover("d95c8a160245273.63b053437982f.png"),
  cover("827192160245319.63b05399d0e4a.png"),
  cover("74aa02160245299.63b053786fad4.png"),
  cover("ac9acd158847861.6392fa213afb4.png"),
  cover("f28082158847789.6392f9e0b1a56.png"),
  cover("22e903158847743.6392f9b7603e6.png"),
  cover("9ebf09158847675.6392f9723c367.png"),
];

export const services = [
  {
    n: "01",
    title: "Social media design",
    tool: "Adobe Photoshop",
    items: ["Post & campaign creatives", "Carousels and stories", "Consistent brand feed"],
    image: projects[0].pieces[1].src,
    tone: "yellow",
  },
  {
    n: "02",
    title: "Logo, branding & packaging",
    tool: "Adobe Illustrator",
    items: ["Logo design", "Logo branding", "Package design", "Package branding"],
    image: projects[1].pieces[3].src,
    tone: "light",
  },
  {
    n: "03",
    title: "Photo manipulation & retouching",
    tool: "Adobe Photoshop",
    items: ["Photo manipulation", "Image retouching", "Photography"],
    image: projects[2].pieces[4].src,
    tone: "dark",
  },
];

export const tools = [
  { short: "Ps", name: "Adobe Photoshop", tone: "ps" },
  { short: "Ai", name: "Adobe Illustrator", tone: "ai" },
  { short: "Cv", name: "Canva", tone: "cv" },
  { short: "Cd", name: "CorelDRAW", tone: "cd" },
];

export const education = [
  { year: "2022–2025", title: "B.Voc Multimedia Production & Technology", place: "Gandhigram Rural Institute (Deemed to be University)", note: "CGPA 7.0 / 10" },
  { year: "2016", title: "HSC", place: "St. Aloysius Hr. Sec. School", note: "75%" },
  { year: "2014", title: "SSLC", place: "St. Aloysius Hr. Sec. School", note: "69%" },
];

export const certificate = { title: "Graphic Design", place: "Monz Creative School (Animation & Multimedia)" };
export const languages = ["Tamil", "English", "Kannada"];

export const ticker = [
  "Social Media Design", "Logo Branding", "Package Design", "Photo Manipulation", "Image Retouching",
  "Typography", "Colour Theory", "Photography", "Print & Digital",
];
