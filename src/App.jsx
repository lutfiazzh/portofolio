import { useState, useCallback } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import { HeroImage, listTools, listProyek } from "./data";

// Stagger AOS delays per grid row instead of growing indefinitely (max 400ms)
const staggerDelay = (index, perRow) => (index % perRow) * 100 + 100;

const externalLink = { target: "_blank", rel: "noopener noreferrer" };

function App() {
  const [ready, setReady] = useState(false);
  const handleLoaded = useCallback(() => setReady(true), []);

  return (
    <>
      {!ready && <Preloader onDone={handleLoaded} />}
      <div className="container mx-auto relative">
        <Navbar />

        <main>
          {/*Beranda*/}
          <section className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1 px-4">
            <div className={ready ? "fade-in-up" : "opacity-0"}>
              <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
                <img src={HeroImage} alt="" className="w-10 rounded-md" />
                <q>Turning automatically integrated data into meaningful insights.📊</q>
              </div>
              <h1 className="text-5xl/tight font-bold mb-6">Hi, I am Lutfiatul Ngazizah</h1>
              <p className="text-base/loose mb-6 opacity-50">
                Hi, I'm a Statistics graduate with a passion for data analysis, data visualization,
                and machine learning, and I'm thrilled to have you here!
              </p>
              <div className="flex items-center sm:gap-4 gap-2">
                <a
                  href="https://drive.google.com/drive/folders/1Fw6SsEotA8VqkG5RQIip2rxXfZ3jMchb"
                  {...externalLink}
                  className="flex items-center gap-2 bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
                >
                  Download CV <Icon name="download" />
                </a>
                <a href="#proyek" className="flex items-center gap-2 bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">
                  Projects <Icon name="arrowDown" />
                </a>
              </div>
            </div>
            <img
              src={HeroImage}
              alt="Lutfiatul Ngazizah"
              fetchPriority="high"
              className={`w-[500px] md:ml-auto ${ready ? "fade-in-up [animation-delay:500ms]" : "opacity-0"}`}
            />
          </section>

          {/*Tentang*/}
          <section className="tentang mt-32 py-10" id="tentang">
            <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg" data-aos="fade-up">
              <img src={HeroImage} alt="" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy" />
              <div className="text-base/loose mb-10 text-justify space-y-4">
                <p>
                  I am a Statistics graduate from Diponegoro University with a GPA of 3.83, and I have a genuine interest
                  in data analysis. My journey in the world of data spans the fields of analytics, visualisation,
                  forecasting and machine learning — ranging from building automated KPI dashboards for supply chain
                  teams, implementing SARIMA time series models at a government agency, to achieving 98.3 per cent
                  accuracy in a classification project using XGBoost.
                </p>
                <p>
                  Beyond the technical aspects, I am someone who is always driven by curiosity and a desire to
                  communicate clearly. I have worked as a teaching assistant, led an 11-strong administrative team,
                  acted as a consultant on research projects, and volunteered as a Statistics Officer at the Central
                  Java Central Statistics Agency (BPS) — because I believe that data only has an impact if it is
                  understood by people, not just machines.
                </p>
                <p>
                  I am currently honing my skills by actively developing projects that address real-world business
                  challenges, whether they be dashboards, predictive models or data-driven insights. Please take a look
                  at my work, and feel free to get in touch. Let’s connect!
                </p>
              </div>
              <div className="flex items-center justify-between">
                <img src={HeroImage} alt="" className="w-12 rounded-md sm:block hidden" loading="lazy" />
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-4xl mb-1">
                      {listProyek.length} <span className="text-violet-500">+</span>
                    </p>
                    <p>Projects Completed</p>
                  </div>
                  <div>
                    <p className="text-4xl mb-1">
                      3 <span className="text-violet-500">+</span>
                    </p>
                    <p>Months of Experience</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="tools mt-32 px-4">
              <h2 className="text-4xl/snug font-bold mb-4" data-aos="fade-up">
                Tools I Use
              </h2>
              <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-delay="300">
                Here are some tools I commonly use for Data Analysis, Dashboarding and Design.
              </p>
              <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                {listTools.map((tool, index) => (
                  <div
                    key={tool.nama}
                    className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group"
                    data-aos="fade-up"
                    data-aos-delay={staggerDelay(index, 4)}
                  >
                    <img
                      src={tool.gambar}
                      alt={tool.nama}
                      loading="lazy"
                      className="w-14 h-14 object-contain bg-zinc-800 p-1 group-hover:bg-zinc-900"
                    />
                    <div>
                      <h3 className="font-bold">{tool.nama}</h3>
                      <p className="opacity-50">{tool.ket}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/*Proyek*/}
          <section className="proyek mt-32 py-10 px-4" id="proyek">
            <h2 className="text-center text-4xl font-bold mb-2" data-aos="fade-up">
              Projects
            </h2>
            <p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-delay="300">
              Here are some projects I have worked on
            </p>
            <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
              {listProyek.map((proyek, index) => (
                <div
                  key={proyek.nama}
                  className="p-4 bg-zinc-800 rounded-md flex flex-col"
                  data-aos="fade-up"
                  data-aos-delay={staggerDelay(index, 3)}
                >
                  <img src={proyek.gambar} alt={proyek.nama} loading="lazy" />
                  <h3 className="text-2xl font-bold my-4">{proyek.nama}</h3>
                  <p className="text-base/loose mb-4">{proyek.desk}</p>
                  <div className="flex flex-wrap gap-2">
                    {proyek.tools.map((tool) => (
                      <span key={tool} className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-8">
                    <a href={proyek.link} {...externalLink} className="block text-center bg-violet-700 p-3 rounded-lg hover:bg-violet-600">
                      View Project
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/*Kontak*/}
          <section className="kontak mt-32 md:p-10 p-4" id="kontak">
            <h2 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up">
              Contact
            </h2>
            <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-delay="300">
              Let's connect with me.
            </p>
            <form
              action="https://formsubmit.co/lutfiatulngazizah@gmail.com"
              method="POST"
              className="bg-zinc-800 sm:p-10 p-6 w-full max-w-lg mx-auto rounded-md"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <input type="hidden" name="_subject" value="New message from portfolio website" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="nama">Full Name</label>
                  <input type="text" name="nama" id="nama" autoComplete="name" placeholder="Enter your name..." className="border border-zinc-500 p-2 rounded-md" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="email">Email</label>
                  <input type="email" name="email" id="email" autoComplete="email" placeholder="Enter your email..." className="border border-zinc-500 p-2 rounded-md" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="pesan">Message</label>
                  <textarea name="pesan" id="pesan" rows="7" placeholder="Enter your message..." className="border border-zinc-500 p-2 rounded-md" required></textarea>
                </div>
                <button type="submit" className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer hover:bg-violet-600">
                  Send Message
                </button>
              </div>
            </form>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
