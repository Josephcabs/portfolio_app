"use client";
import { useColor } from "@/lib/provider/ColorProvider";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const skills = [
  { area: "Languages", items: "TypeScript, JavaScript, Java, SQL" },
  { area: "Frontend", items: "React, Next.js (App Router), Vite" },
  {
    area: "Backend & integrations",
    items:
      "Spring Boot, REST APIs, tRPC, WebSockets, third-party API integrations",
  },
  { area: "Data", items: "PostgreSQL, MongoDB, Prisma, Supabase" },
  {
    area: "Identity & payments",
    items: "Clerk, authentication and authorization, Stripe Connect",
  },
  {
    area: "Infrastructure & delivery",
    items:
      "Cloud infrastructure, CI/CD, dependency management, version upgrades, observability, Dynatrace",
  },
  {
    area: "Quality engineering",
    items:
      "Cypress, end-to-end testing, load testing, PR review and release validation",
  },
  {
    area: "Enterprise platforms",
    items: "ServiceNow, ITSM, workflow automation, business rules",
  },
  {
    area: "Engineering leadership",
    items:
      "Technical hiring, product roadmap input, mentoring, onboarding, stakeholder collaboration, Scrum",
  },
];

const training = [
  "Certified ScrumMaster (CSM), Scrum Alliance, 2024–2026",
  "HackerRank Java (Basic)",
  "Code Differently: 20-week software engineering bootcamp",
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  const { screenColor, gradientColors, opposingColor } = useColor();

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <div
        style={
          {
            "--dynamic-color": screenColor,
            "--darker-color": opposingColor,
          } as React.CSSProperties
        }
        className="flex flex-col items-center justify-center text-[#a3a3a3]"
      >
        <h1
          style={
            {
              "--gradient-bg": `linear-gradient(to right, ${gradientColors.darkerColor}, ${screenColor}, ${gradientColors.darkerColor})`,
              backgroundImage: "var(--gradient-bg)",
            } as React.CSSProperties
          }
          className="flex tems-center justify-center text-4xl font-bold py-12 text-4xl bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-flow"
        >
          About Me
        </h1>
        <button
          onClick={() => router.push("/")}
          className="text-3xl left-0 text-dynamic px-6 py-2 rounded hover:bg-dynamic antialiased overflow-hidden duration-500 transition-all hover:text-black hover:px-4 hover:bg-opacity-80 hover:text-opacity-100"
        >
          Back to terminal
        </button>
        <div className="flex flex-col items-center justify-center text-[#a3a3a3]">
          <div className="flex flex-col items-center justify-center pb-5 w-[90%] sm:w-[80%] md:w-[60%] ">
            <Card
              sx={{ color: "#a3a3a3", backgroundColor: "#171717" }}
              className="transition-all duration-300 border-2 border-transparent hover:border-dynamic hover:shadow-lg hover:shadow-dynamic"
            >
              <CardMedia
                sx={{ height: 600 }}
                image="/mhvsth.png"
                title="Boxing"
              />
              <CardContent>
                <Typography
                  gutterBottom
                  component="div"
                  className="text-center !text-xl md:!font-bold md:!text-2xl"
                >
                  <p>
                    I&apos;m Joseph Caballero, a software engineer who enjoys
                    taking ownership of complex technical problems and turning
                    business needs into practical software.
                  </p>
                  <div className="mt-6 text-left space-y-4 text-xl font-normal md:text-2xl">
                    <p>
                      My experience spans building a startup platform from
                      scratch, modernizing enterprise systems, automating
                      government workflows, and supporting production healthcare
                      applications. I also invest in the people behind the
                      technology, having mentored aspiring engineers, developed
                      programming workshops, and contributed to technical hiring
                      and product direction.
                    </p>
                    <div className="space-y-2">
                      <h2 className="font-bold text-dynamic">
                        Technical skills
                      </h2>
                      <ul className="list-disc space-y-2 px-5">
                        {skills.map(({ area, items }) => (
                          <li key={area}>
                            <span className="font-bold">{area}:</span> {items}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-bold text-dynamic">
                        Training & certifications
                      </h2>
                      <ul className="list-disc space-y-2 px-5">
                        {training.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-bold text-dynamic">
                        Outside of work
                      </h2>
                      <p>
                        Boxing and strength training keep me calm under pressure
                        and disciplined in engineering.
                      </p>
                    </div>
                  </div>
                </Typography>
              </CardContent>
              <CardActions className="flex justify-center">
                <Button
                  href="https://www.youtube.com/watch?v=gaOTSMB6hLQ&pp=ygUebWFydmluIGhhZ2xlciB2cyB0aG9tYXMgaGVhcm5z"
                  target="_blank"
                  size="small"
                  className="hover:bg-dynamic antialiased 
    overflow-hidden 
    duration-500 
    transition-all 
    hover:text-darker
    hover:px-4
    hover:bg-opacity-80 
    hover:text-opacity-100"
                  sx={{ fontSize: "1rem", color: "#a3a3a3" }}
                >
                  View My Favorite Fight
                </Button>
              </CardActions>
            </Card>
          </div>
        </div>
      </div>
      {isVisible && (
        <button
          id="back-to-top"
          onClick={scrollToTop}
          className="fixed bottom-0 right-0 text-1xl text-[#a3a3a3] w-auto transition-all duration-500 hover:text-darker hover:bg-dynamic font-bold hover:bg-opacity-80 
    hover:text-opacity-100 
    antialiased 
    overflow-hidden 
    hover:px-4
    hover:bg-opacity-80 
    hover:text-opacity-100
    "
        >
          Go To Top
        </button>
      )}
    </>
  );
}
