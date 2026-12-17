"use client";
import { useColor } from "@/lib/provider/ColorProvider";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Project {
  name: string;
  pitch: string;
  approach: string;
  result: string;
  featured?: boolean;
  link?: { href: string; label: string };
}

const projects: Project[] = [
  {
    name: "Unify — Arplans",
    pitch:
      "End-to-end vendor procurement and compliance platform for institutional organizations.",
    approach:
      "Full-stack web application, cloud infrastructure, authentication, access controls, payments, observability, CI/CD, end-to-end and load testing.",
    result:
      "Evolved from an event-management concept into a live institutional platform with partnerships and successful payment processing.",
    featured: true,
    link: { href: "https://arplans.co/unify", label: "View Unify" },
  },
  {
    name: "Knowledge-Base Retirement Automation — Delaware DTI",
    pitch:
      "Replaced repetitive ServiceNow article retirement with automated bulk processing.",
    approach: "ServiceNow, workflow automation.",
    result:
      "Approximately 30,000 articles retired within minutes; an estimated 120,000 manual clicks eliminated.",
  },
  {
    name: "Accessibility Integration — Delaware DTI",
    pitch:
      "Prepared a connection between an accessibility platform and the state's ServiceNow environment.",
    approach: "ServiceNow, JavaScript, API integration, data modeling.",
    result:
      "Built the API infrastructure and data fields for the integration; final activation was pending when I left.",
  },
  {
    name: "Code Combat — Code Differently",
    pitch:
      "Interactive coding sessions that turn algorithm practice into collaborative problem-solving.",
    approach:
      "Data structures, algorithms, guided coding, one-on-one mentorship.",
    result:
      "Created a reusable format for learner support and observed improvements in student understanding.",
  },
  {
    name: "Healthcare Software Quality — Secured Health",
    pitch:
      "Strengthened quality and release readiness for healthcare software.",
    approach: "Automated testing, PR validation, release validation.",
    result:
      "Established quality practices and helped onboard incoming engineers.",
  },
];

export default function Repos() {
  const { screenColor, gradientColors, opposingColor } = useColor();
  const [isVisible, setIsVisible] = useState(false);

  const router = useRouter();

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
          className="flex items-center justify-center text-4xl font-bold py-12 text-4xl bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-flow"
        >
          Selected Projects
        </h1>
        <button
          onClick={() => router.push("/")}
          className="text-3xl left-0 text-dynamic px-6 py-2 rounded hover:bg-dynamic antialiased overflow-hidden duration-500 transition-all hover:text-darker hover:px-4 hover:bg-opacity-80 hover:text-opacity-100"
        >
          Back to terminal
        </button>
        <div className="grid w-[90%] grid-cols-1 gap-5 py-5 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.name}
              className={`flex flex-col transition-all duration-300 border-2 border-transparent hover:border-dynamic hover:shadow-lg hover:shadow-dynamic ${project.featured ? "md:col-span-2" : ""}`}
              sx={{ color: "#a3a3a3", backgroundColor: "#171717" }}
            >
              <CardContent className="grow text-[#a3a3a3]">
                <Typography
                  gutterBottom
                  className="text-center !text-2xl !font-bold md:!text-3xl"
                  component="h2"
                >
                  {project.name}
                </Typography>
                <Typography
                  component="div"
                  className="space-y-4 !text-lg md:!text-xl"
                >
                  <p>{project.pitch}</p>
                  <p>
                    <span className="font-bold text-dynamic">Approach:</span>{" "}
                    {project.approach}
                  </p>
                  <p>
                    <span className="font-bold text-dynamic">Result:</span>{" "}
                    {project.result}
                  </p>
                </Typography>
              </CardContent>
              {project.link && (
                <CardActions className="flex justify-center">
                  <Button
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-dynamic antialiased overflow-hidden duration-500 transition-all hover:text-darker hover:px-4 hover:bg-opacity-80 hover:text-opacity-100"
                    size="small"
                    sx={{ fontSize: "1rem", color: "#a3a3a3" }}
                  >
                    {project.link.label}
                  </Button>
                </CardActions>
              )}
            </Card>
          ))}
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
