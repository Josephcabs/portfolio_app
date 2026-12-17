"use client";
import { useColor } from "@/lib/provider/ColorProvider";
import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const { screenColor, gradientColors, opposingColor } = useColor();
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
          className="flex tems-center justify-center text-4xl font-bold py-12 text-4xl bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-flow"
        >
          Contact Me
        </h1>
        <button
          onClick={() => router.push("/")}
          className="text-3xl left-0 text-dynamic px-6 py-2 rounded hover:bg-dynamic antialiased overflow-hidden duration-500 transition-all hover:text-darker hover:px-4 hover:bg-opacity-80 hover:text-opacity-100"
        >
          Back to terminal
        </button>
        <div className="w-[90%] sm:w-[80%] md:w-[60%] flex justify-center text-4xl pb-5">
          <Card
            sx={{
              color: "#a3a3a3",
              backgroundColor: "#171717",
            }}
            className="transition-all duration-300 border-2 border-transparent hover:border-dynamic hover:shadow-lg hover:shadow-dynamic"
          >
            <CardHeader
              sx={{
                display: "flex",
                width: "100%",
              }}
              avatar={
                <Avatar
                  sx={{ width: 100, height: 100 }}
                  className="bg-transparent"
                  src="/linkedin.png"
                  aria-label="Linkedin"
                  variant="circular"
                />
              }
            />
            <CardContent>
              <Typography
                gutterBottom
                component="p"
                className="!text-xl !font-bold text-center md:!text-2xl"
              >
                Software engineer and founding engineer. Reach out about
                engineering roles, product work, or mentoring.
                <br />
                <br />
                LinkedIn is the best place to connect.
              </Typography>
            </CardContent>
            <CardActions className="flex justify-center">
              <Button
                href="https://www.linkedin.com/in/joseph-caballero-811bab280/"
                size="small"
                target="_blank"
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
                View My LinkedIn
              </Button>
            </CardActions>
          </Card>
        </div>

        <div className="w-[90%] sm:w-[80%] md:w-[60%] flex justify-center text-4xl pb-5">
          <Card
            sx={{
              color: "#a3a3a3",
              backgroundColor: "#171717",
            }}
            className="transition-all duration-300 border-2 border-transparent hover:border-dynamic hover:shadow-lg hover:shadow-dynamic"
          >
            <CardHeader
              sx={{
                display: "flex",
                width: "100%",
              }}
              avatar={
                <Avatar
                  sx={{ width: 100, height: 100 }}
                  className="bg-transparent"
                  src="/mail.png"
                  aria-label="Linkedin"
                  variant="circular"
                />
              }
            />
            <CardContent>
              <Typography
                gutterBottom
                component="p"
                className="!text-xl !font-bold text-center md:!text-2xl"
              >
                Prefer email? Send me a note about a role, a project, or
                mentoring.
              </Typography>
            </CardContent>
            <CardActions className="flex justify-center">
              <Button
                href="mailto:Jxcaballero244@gmail.com"
                size="small"
                target="_blank"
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
                Email Me
              </Button>
            </CardActions>
          </Card>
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
