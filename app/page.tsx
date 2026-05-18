import { Hero } from "./components/Hero";
import { Chat } from "./components/Chat";
import { Services } from "./components/Services";
import { CaseStudies } from "./components/CaseStudies";
import { Stack } from "./components/Stack";
import { About } from "./components/About";
import { Contact } from "./components/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <Chat />
      <Services />
      <CaseStudies />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
