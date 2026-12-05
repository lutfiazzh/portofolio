import HeroImage from "/assets/hero-img.webp";

import DataStudio from "/assets/tools/data_studio.png";
import VSCode from "/assets/tools/vscode.png";
import Canva from "/assets/tools/canva.png";
import PowerBI from "/assets/tools/PowerBI.png";
import GitHub from "/assets/tools/github.png";
import Excel from "/assets/tools/microsoftexcel.png";
import SPSS from "/assets/tools/spsslogo.png";
import EViews from "/assets/tools/logoeviews.png";
import Spreadsheet from "/assets/tools/Spreadsheet.png";
import MySQL from "/assets/tools/mysqllogo.png";
import R from "/assets/tools/logoR.png";
import RStudio from "/assets/tools/RStudio.png";
import Colab from "/assets/tools/googlecolablogo.png";
import BigQuery from "/assets/tools/googlebigquery.png";

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";
import Proyek5 from "/assets/proyek/proyek5.webp";
import Proyek6 from "/assets/proyek/Proyek6.webp";
import Proyek7 from "/assets/proyek/Proyek7.webp";

export { HeroImage };

export const navLinks = [
  { href: "#beranda", label: "Home" },
  { href: "#tentang", label: "About" },
  { href: "#proyek", label: "Projects" },
  { href: "#kontak", label: "Contact" },
];

export const socialLinks = [
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/lutfiatulngazizah/" },
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/ltfia_zh/" },
  { icon: "github", label: "GitHub", href: "https://github.com/lutfiazzh" },
];

export const listTools = [
  { gambar: DataStudio, nama: "Google Data Studio", ket: "Dashboard" },
  { gambar: VSCode, nama: "Visual Studio Code", ket: "Code Editor" },
  { gambar: Canva, nama: "Canva", ket: "Design App" },
  { gambar: PowerBI, nama: "Power BI", ket: "Dashboard" },
  { gambar: GitHub, nama: "GitHub", ket: "Repository" },
  { gambar: Excel, nama: "Microsoft Excel", ket: "Data Analysis" },
  { gambar: SPSS, nama: "SPSS", ket: "Statistical Software" },
  { gambar: EViews, nama: "EViews", ket: "Statistical Software" },
  { gambar: Spreadsheet, nama: "Google Spreadsheet", ket: "Spreadsheet" },
  { gambar: MySQL, nama: "MySQL", ket: "Database" },
  { gambar: R, nama: "R", ket: "Statistical Software" },
  { gambar: RStudio, nama: "RStudio", ket: "Statistical Software" },
  { gambar: Colab, nama: "Google Colab", ket: "Development Environment" },
  { gambar: BigQuery, nama: "Google BigQuery", ket: "Data Warehouse" },
];

export const listProyek = [
  {
    gambar: Proyek1,
    nama: "Service Center Monitoring Dashboard",
    desk: "Built a multi-branch, multi-brand Looker Studio dashboard surfacing 60+ outstanding service processes, improving cross-branch performance visibility.",
    tools: ["Spreadsheets", "Google Data Studio", "Canva"],
    link: "https://datastudio.google.com/reporting/5645a0f4-acc3-4a3f-943c-1653fff9e70a",
  },
  {
    gambar: Proyek7,
    nama: "Portfolio Website",
    desk: "Designed and developed a personal portfolio website using React and Vite, deployed via GitHub to showcase data analytics projects and skills.",
    tools: ["VS Code", "Vite", "React JS", "Canva", "GitHub"],
    link: "https://github.com/lutfiazzh/portofolio",
  },
  {
    gambar: Proyek2,
    nama: "KPI Technician Team Dashboard",
    desk: "Developed a real-time KPI dashboard tracking technician team performance, installation targets, and defect rates using Google Data Studio.",
    tools: ["Spreadsheets", "Google Data Studio", "Canva"],
    link: "https://datastudio.google.com/reporting/308be374-d0d6-4f30-bbb2-6c8ec6d1949a",
  },
  {
    gambar: Proyek3,
    nama: "Operational Tracking Check Dashboard",
    desk: "Built an operational tracking dashboard integrating Google Forms field data with Looker Studio visualization for daily monitoring.",
    tools: ["Spreadsheets", "Google Data Studio", "Canva", "Google Forms"],
    link: "https://datastudio.google.com/reporting/5353951d-7a9e-4b1a-8ac7-a2092dc2d2b7",
  },
  {
    gambar: Proyek4,
    nama: "Hybrid K-Medoids Clustering & Genetic Algorithm Computer Program",
    desk: "Built a hybrid clustering program combining K-Medoids and Genetic Algorithm optimization in R for statistical group analysis.",
    tools: ["Google Colaboratory", "R", "R Studio", "SPSS", "Microsoft Excel"],
    link: "https://drive.google.com/drive/folders/1HbnyvZZmNmkuyz9jda-hfXGINPTrIbSg?usp=sharing",
  },
  {
    gambar: Proyek5,
    nama: "Indonesian Water Quality Index Classification for Lecturer Project",
    desk: "Classified Indonesian water quality index status using statistical modeling in R and SPSS as part of a lecturer-led research project.",
    tools: ["Microsoft Excel", "Google Colaboratory", "Google Spreadsheet", "SPSS", "R", "R Studio"],
    link: "https://drive.google.com/drive/folders/1K1NYpUEYdd8J0yJKd2MmKp4rs9kDcyf_?usp=sharing",
  },
  {
    gambar: Proyek6,
    nama: "Sentiment Classification for Instagram Reels Posts using Machine Learning",
    desk: "Built a sentiment classification model for Instagram Reels comments using machine learning in R with text preprocessing techniques.",
    tools: ["Google Colaboratory", "Microsoft Excel", "Google Spreadsheet", "R", "R Studio"],
    link: "https://drive.google.com/drive/folders/1P6ThjUmprM09FM_B8MmKSBOQe7p1B8eq?usp=sharing",
  },
];
