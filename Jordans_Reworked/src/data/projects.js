import { ExternalLink, Code2 } from "lucide-react";

export const projects = [
  {
    name: "All Along the Jordans",
    group: "Games",
    desc: "Help Guy battle through the Dark Lord’s guards to reclaim his red Jordans in this turn-based browser RPG.",
    links: [
      { label: "Play game", href: "/games/jordans/", icon: ExternalLink },
      {
        label: "Repo",
        href: "https://github.com/MarcusBullock22/Game-Creations/tree/master/Final_game",
        icon: Code2,
      },
    ],
    stack: ["JavaScript", "Canvas", "Pixel art"],
  },
  {
    name: "RuneScape Item Mercher",
    group: "AI",
    desc: "Automates price checks and flipping strategies; passive in-game income with risk controls.",
    links: [
      {
        label: "Live Demo",
        href: "https://marcusbullock22-python-runescapeitemmerchermain-usrsts.streamlit.app/",
        icon: ExternalLink,
      },
      {
        label: "Repo",
        href: "https://github.com/MarcusBullock22/Python/tree/main/RunescapeItemMercher",
        icon: Code2,
      },
    ],
    stack: ["Python", "Pandas", "Streamlit", "Requests"],
  },
  {
    name: "Scholarship Updater (AI Automation)",
    group: "AI",
    desc: "Automated scholarship discovery and tracking system that scrapes eligibility data, updates active opportunities, and uses an AI personality layer to generate tailored scholarship essays.",
    links: [
      {
        label: "Repo",
        href: "https://github.com/MarcusBullock22/Python/tree/main/ScholarshipApp",
        icon: ExternalLink,
      },
    ],
    stack: ["Python", "Web Scraping", "GPT-4", "Streamlit", "APIs"],
  },
];
