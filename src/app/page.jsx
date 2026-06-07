"use client";

import React, { useState } from "react";
import Hero from "../components/Hero";
import NavigationMenu from "../components/NavigationMenu";
import ClinicalTimeline from "../components/ClinicalTimeline";
import EngineeringProjects from "../components/EngineeringProjects";
import Skills from "../components/Skills";
import ProjectConfigurator from "../components/ProjectConfigurator";
import ContactForm from "../components/ContactForm";
import ResumeModal from "../components/ResumeModal";

const clinicalRotations = [
  {
    period: "2019 - 2026",
    title: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
    institution: "Obafemi Awolowo University (OAU), Ile-Ife",
    description:
      "Comprehensive medical degree focused on clinical therapeutics, surgical assisting, emergency procedures, pediatrics, and healthcare systems planning.",
    icon: "GraduationCap",
  },
  {
    period: "2022 - 2026",
    title: "Clinical Trainee / Intern",
    institution:
      "Obafemi Awolowo University Teaching Hospitals Complex (OAUTHC)",
    description:
      "Direct patient triage, clinical examinations, surgical theater assisting, and optimization of ward documentation workflows to reduce data retrieval errors.",
    icon: "Activity",
  },
];

const skillMatrix = {
  clinical: [
    { name: "Emergency Patient Triage & Diagnostics", level: 95 },
    { name: "Clinical Research & GCP Methodology", level: 90 },
  ],
  engineering: [
    { name: "React.js / Next.js / Vue.js Frameworks", level: 94 },
    { name: "Node.js / Express.js / Django (Python)", level: 90 },
  ],
};

export default function Home() {
  const [focusMode, setFocusMode] = useState("hybrid");
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedSkillTag, setSelectedSkillTag] = useState(null);

  const [configurator, setConfigurator] = useState({
    objective: "Hiring Senior Full-Stack Engineer",
    stack: "React.js / Next.js Stack",
    standard: "HIPAA & GCP Security Core",
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formState, setFormState] = useState("idle");
  const [formProgressMsg, setFormProgressMsg] = useState("");

  const applyConfiguratorToForm = () => {
    const customizedSubject = `Configurator Selection: ${configurator.objective}`;
    const customizedMessage = `Hi Dr. Chinonso,\n\nI review your clinical software portfolio and set target parameters:\n- Goal: ${configurator.objective}\n- Stack: ${configurator.stack}\n- Security: ${configurator.standard}\n\nLet's discuss.`;
    setFormData({
      name: "",
      email: "",
      subject: customizedSubject,
      message: customizedMessage,
    });
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setFormState("sending");
    setFormProgressMsg("Transmitting parameters securely...");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <div className="bg-[#070a13] min-h-screen text-slate-100 font-sans">
      <NavigationMenu />
      <Hero focusMode={focusMode} setResumeModalOpen={setResumeModalOpen} />
      <ClinicalTimeline clinicalRotations={clinicalRotations} />
      <EngineeringProjects setSelectedSkillTag={setSelectedSkillTag} />
      <Skills
        skillMatrix={skillMatrix}
        selectedSkillTag={selectedSkillTag}
        setSelectedSkillTag={setSelectedSkillTag}
      />
      <ProjectConfigurator
        configurator={configurator}
        setConfigurator={setConfigurator}
        applyConfiguratorToForm={applyConfiguratorToForm}
      />
      <ContactForm
        formData={formData}
        setFormData={setFormData}
        handleSendMessage={handleSendMessage}
        formState={formState}
        formProgressMsg={formProgressMsg}
      />
      <ResumeModal
        resumeModalOpen={resumeModalOpen}
        setResumeModalOpen={setResumeModalOpen}
      />
    </div>
  );
}
