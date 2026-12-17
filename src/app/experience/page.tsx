"use client";
import { useColor } from "@/lib/provider/ColorProvider";
import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface Role {
  company: string;
  title: string;
  dates: string;
  highlights: string[];
  tech?: string;
}

const roles: Role[] = [
  {
    company: "JPMorgan Chase & Co.",
    title: "Software Engineer I",
    dates: "April 2026 – Present · Consumer & Community Banking",
    highlights: [
      "Maintain internal applications and their dependencies, supporting reliable environments for teams conducting user acceptance testing.",
      "Own software version upgrades and ongoing application maintenance to keep internal systems current.",
      "Contribute to customer-facing application development and support the engineering delivery of a new product alongside teammates.",
    ],
    tech: "Java, Spring Boot, React, SQL, Dynatrace, CI/CD",
  },
  {
    company: "Arplans",
    title: "Founding Engineer",
    dates: "March 2024 – Present",
    highlights: [
      "Built Arplans' original event-management platform from a Wix concept into a working application, independently establishing its technical foundation.",
      "Evolved the platform into Unify, developing end-to-end capabilities for vendor discovery, compliance, and payment processing as the business expanded into institutional procurement.",
      "Modernized cloud infrastructure, authentication, access controls, data protection, monitoring, and CI/CD to meet institutional customers' reliability and security needs.",
      "Strengthened end-to-end and load-testing practices in response to cross-service production issues, using system monitoring and customer feedback to guide troubleshooting.",
      "Helped shape technical hiring and product roadmap decisions while building the platform that supported institutional partnerships and live payment processing.",
    ],
  },
  {
    company: "Secured Health",
    title: "Software Engineer & QA Engineer",
    dates: "December 2023 – Present",
    highlights: [
      "Progressed from QA extern into software engineering, taking responsibility for customer-driven changes to a live healthcare application used by community health workers and organizations.",
      "Expanded into infrastructure and architecture work, contributing to the technical foundation for a new business model and developing early product prototypes for partner discussions.",
      "Established automated quality assurance practices and took ownership of pull-request and release validation.",
      "Grew from an extern into a mentoring and onboarding role, managing approximately three incoming externs on behalf of the CTO.",
    ],
  },
  {
    company: "Code Differently",
    title: "Contract Software Engineer",
    dates: "December 2026 – Present",
    highlights: [
      "Contribute application code changes supporting the organization's internal operations and community engagement.",
    ],
  },
  {
    company: "Delaware Department of Technology and Information",
    title: "Product Specialist I",
    dates: "November 2025 – March 2026 · ServiceNow / IT Service Management",
    highlights: [
      "Automated the retirement of approximately 30,000 ServiceNow knowledge-base articles within minutes, eliminating an estimated 120,000 manual clicks.",
      "Served as the sole technical representative on an ADA accessibility platform integration, coordinating requirements and validating accessibility-related data across multiple state departments.",
      "Developed JavaScript-based API integration infrastructure and the supporting ServiceNow data model, completing the technical groundwork ahead of final activation.",
      "Improved contractor management workflows and UI, enhanced contract-expiration email notifications, and applied business rules to automate operational tasks.",
    ],
    tech: "ServiceNow, JavaScript, API integrations, data modeling, workflow automation",
  },
  {
    company: "Code Differently",
    title: "Teaching Assistant",
    dates: "June – November 2025 (approx.)",
    highlights: [
      "Supported more than 50 learners across two software engineering cohorts in programming fundamentals, data structures, algorithms, and technical problem-solving.",
      "Context-switched across individual externship projects to help students diagnose issues, understand unfamiliar code, and keep progressing.",
      "Created Code Combat, an interactive problem-solving session that helps students discuss algorithms and develop their technical reasoning.",
    ],
  },
];

export default function Experience() {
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
            "--darker-color": opposingColor,
            "--dynamic-color": screenColor,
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
          Experience
        </h1>
        <button
          onClick={() => router.push("/")}
          className="text-3xl left-0 text-dynamic px-6 py-2 rounded hover:bg-dynamic antialiased overflow-hidden duration-500 transition-all hover:text-darker hover:px-4 hover:bg-opacity-80 hover:text-opacity-100"
        >
          Back to terminal
        </button>
        <div className="w-[90%] sm:w-[80%] md:w-[60%] flex justify-center text-4xl pb-5">
          <Card
            sx={{ color: "#a3a3a3", backgroundColor: "#171717" }}
            className="transition-all duration-300 border-2 border-transparent hover:border-dynamic hover:shadow-lg hover:shadow-dynamic"
          >
            <CardHeader
              sx={{
                display: "flex",
                width: "100%",
              }}
              avatar={
                <Avatar
                  sx={{ height: 100, width: 100 }}
                  className="bg-transparent"
                  aria-label="github"
                  variant="circular"
                  src="/github.png"
                />
              }
            />
            <CardMedia
              component="img"
              height="600"
              image="/coding.png"
              aria-label="coding"
            />
            <CardContent>
              <Typography
                gutterBottom
                component="div"
                className="text-center !text-xl md:!font-bold md:!text-2xl"
              >
                <p>
                  From turning early product concepts into working platforms to
                  maintaining infrastructure, improving quality, and mentoring
                  developers.
                </p>
                <div className="space-y-6 text-left text-xl font-normal md:text-2xl mt-6">
                  {roles.map((role) => (
                    <div
                      key={`${role.company}-${role.title}`}
                      className="space-y-3"
                    >
                      <div>
                        <h2 className="font-bold text-dynamic">
                          {role.title} — {role.company}
                        </h2>
                        <p className="text-lg">{role.dates}</p>
                      </div>
                      <ul className="list-disc px-5 space-y-2">
                        {role.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      {role.tech && (
                        <p className="text-lg">
                          <span className="font-bold">Tech:</span> {role.tech}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Typography>
            </CardContent>
            <CardActions className="flex justify-center">
              <Button
                href="https://github.com/Josephcabs"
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
                View My Github
              </Button>
            </CardActions>
          </Card>
        </div>
        {/* TODO: restore the resume card once public/resume.pdf is current */}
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
