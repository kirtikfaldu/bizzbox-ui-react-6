import React from "react";

import HeroSection from "../components/HeroSection";
import DepartmentsSection from "../components/DepartmentsSection";
import CounterSection from "../components/CounterSection";   // ✅ ADD THIS
import JoinOurTeamSection from "../components/JoinOurTeamSection"; // ✅ ADD THIS
import FooterSection from "../components/FooterSection";
import TeamSection from "../components/TeamSection";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <TeamSection />
      <CounterSection />
      <DepartmentsSection />
      <JoinOurTeamSection />
      <FooterSection />
    </>
  );
};

export default HomePage;
