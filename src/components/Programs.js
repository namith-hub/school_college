import React, { useState } from 'react';
import { BookOpen, Code, Compass, GraduationCap, Clock, CheckCircle } from 'lucide-react';
import './Programs.css';

export default function Programs({ onEnquireClick }) {
  const [activeTab, setActiveTab] = useState('school');

  const tabs = [
    { id: 'school', label: 'Primary & High School', icon: Compass },
    { id: 'pu', label: 'Pre-University (PU)', icon: BookOpen },
    { id: 'degree', label: 'Degree Programs', icon: GraduationCap },
    { id: 'skill', label: 'Skill Development', icon: Code }
  ];

  const programData = {
    school: [
      {
        title: "Primary School (Grades 1-5)",
        subtitle: "Holistic Foundations",
        description: "Empowering children with core literacies, visual arts, and STEM basics using project-based exploratory frameworks.",
        duration: "5 Years",
        curriculum: ["Inquiry-based learning", "Coding & logic games", "Language immersion", "Eco-literacy clubs"],
        iconBg: "#EAD189"
      },
      {
        title: "Middle School (Grades 6-8)",
        subtitle: "Interactive Discovery",
        description: "Focusing on science experimentation, advanced mathematical thinking, literary analysis, and structured physical training.",
        duration: "3 Years",
        curriculum: ["Design thinking bootcamps", "Introduction to robotics", "Foreign languages", "Structured sports programs"],
        iconBg: "#C5A880"
      },
      {
        title: "High School (Grades 9-10)",
        subtitle: "Analytical Excellence",
        description: "Rigorous academic preparation (CBSE / ICSE equivalent standards) geared towards scientific inquiry, research, and critical thinking.",
        duration: "2 Years",
        curriculum: ["Physics, Chem, Bio Labs", "Computer science basics", "Civic responsibility focus", "National Olympiad coaching"],
        iconBg: "#D4AF37"
      }
    ],
    pu: [
      {
        title: "PCMB Stream (Science)",
        subtitle: "Physics, Chem, Math, Biology",
        description: "Intense preparative track designed for students aiming for careers in medicine, biotechnology, and biochemical engineering.",
        duration: "2 Years",
        curriculum: ["NEET/AIIMS competitive prep", "Modern microbiology lab work", "Mathematical modeling", "Integrated chemistry practicals"],
        iconBg: "#D4AF37"
      },
      {
        title: "PCMC Stream (Science)",
        subtitle: "Physics, Chem, Math, Comp Sci",
        description: "Elite technological preparation pathway focusing on engineering, software systems, and physics experimentation.",
        duration: "2 Years",
        curriculum: ["JEE Main/Advanced prep", "Advanced Java & C++ lab", "Applied physics models", "Calculus & linear algebra"],
        iconBg: "#C5A880"
      },
      {
        title: "CEBA Stream (Commerce)",
        subtitle: "Comp Sci, Econ, Business, Accountancy",
        description: "A pathway to understanding global markets, starting tech startups, corporate law, and professional accounting structures.",
        duration: "2 Years",
        curriculum: ["CA Foundation coaching", "Mock startup incubator", "Macro & micro economics", "Digital accounting applications"],
        iconBg: "#EAD189"
      }
    ],
    degree: [
      {
        title: "BCA (Computer Applications)",
        subtitle: "Software Development & Systems",
        description: "A professional degree tailored to cloud architecture, web engineering, database systems, and mobile app programming.",
        duration: "3 Years",
        curriculum: ["Full stack development", "Cloud engineering labs", "Database administrations", "Industry capstone project"],
        iconBg: "#C5A880"
      },
      {
        title: "B.Sc. (Data Science & AI)",
        subtitle: "Modern Computational Science",
        description: "Advanced analytical degree focusing on machine learning pipelines, probability modeling, python scripting, and visual analytics.",
        duration: "3-4 Years (Honors)",
        curriculum: ["AI model training", "Big data computing (Spark)", "Statistical algorithms", "Research paper publishing"],
        iconBg: "#D4AF37"
      },
      {
        title: "BBA (Digital Marketing & Management)",
        subtitle: "Global Leadership Foundations",
        description: "Designed for business analytics, strategic expansion, organizational psychology, and international trade.",
        duration: "3 Years",
        curriculum: ["Venture design workshop", "Social media analytics", "Supply chain management", "Summer corporate internship"],
        iconBg: "#EAD189"
      }
    ],
    skill: [
      {
        title: "AI & Robotics Certification",
        subtitle: "Innovation Center Specialization",
        description: "Hands-on robotics prototyping, hardware programming, neural network building, and Internet-of-Things designs.",
        duration: "6 Months",
        curriculum: ["Arduino & Raspberry Pi kits", "OpenCV image processing", "Custom drone assembly", "Robo-wars capstone"],
        iconBg: "#D4AF37"
      },
      {
        title: "Design Thinking & UI/UX",
        subtitle: "Digital Arts Laboratory",
        description: "Industry-standard training in wireframing, Figma design, user research, user journey mapping, and usability testing.",
        duration: "4 Months",
        curriculum: ["Figma components & auto-layout", "Client portfolio creation", "User research methodologies", "Hi-fi mockups creation"],
        iconBg: "#C5A880"
      },
      {
        title: "Model United Nations & MUN Prep",
        subtitle: "Youth Leadership Forum",
        description: "Rigorous research, debate simulations, public speech coaching, resolution drafting, and diplomatic networking strategies.",
        duration: "Ongoing",
        curriculum: ["Geopolitical research databases", "Public speaking bootcamps", "Crisis committee simulations", "Travel to inter-state conferences"],
        iconBg: "#EAD189"
      }
    ]
  };

  return (
    <section id="programs" className="section programs-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Academic Portfolios</span>
          <h2 className="section-title">Nurturing Excellence Across All Tiers</h2>
          <p className="section-desc">
            We provide an integrated spectrum of education, equipping students from early childhood to career entry with advanced academic skillsets.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="programs-tabs-wrapper reveal">
          <div className="programs-tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="programs-grid reveal">
          {programData[activeTab].map((prog, idx) => (
            <div key={idx} className="glass-card program-card gold-border-glow">
              <div className="program-header">
                <div className="program-title-box">
                  <span className="program-subtitle">{prog.subtitle}</span>
                  <h3>{prog.title}</h3>
                </div>
                <div className="duration-tag">
                  <Clock size={14} />
                  <span>{prog.duration}</span>
                </div>
              </div>

              <p className="program-desc">{prog.description}</p>
              
              <div className="program-curriculum">
                <h4>Curriculum Highlights</h4>
                <ul>
                  {prog.curriculum.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <CheckCircle className="check-icon" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="btn btn-primary program-cta" onClick={onEnquireClick}>
                Enquire Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
