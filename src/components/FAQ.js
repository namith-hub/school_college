import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is the general admission procedure for PU & Degree Colleges?",
      answer: "Admissions start with submitting an online inquiry form. Candidates are called for a campus counseling session, followed by an entrance test. Selection is based on cumulative marks in qualifications and entrance evaluations."
    },
    {
      question: "What syllabus is followed at the school level?",
      answer: "We follow an integrated CBSE/ICSE-aligned curriculum that emphasizes analytical thinking, hands-on scientific projects, design thinking programs, and language proficiency."
    },
    {
      question: "Does the institution provide transportation facilities?",
      answer: "Yes, we operate a secure fleet of school buses covering major parts of the city. All vehicles are equipped with speed governors, GPS trackers, CCTV cameras, and trained safety staff."
    },
    {
      question: "Are scholarships available for meritorious students?",
      answer: "Kuvempunagar Educational Institute offers merit-based scholarships covering up to 50% of the tuition fees for students securing high ranks in competitive entrance tests and national-level sports achievements."
    },
    {
      question: "How can I apply for a faculty role at Kuvempunagar Educational Institute?",
      answer: "You can navigate to the Careers page, review vacant roles, and fill out our Faculty Recruitment Form. Be sure to upload your updated Resume (PDF/DOC) and Cover Letter. Selected profiles will be invited for evaluation demo sessions."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Common Queries</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">
            Find immediate answers to questions about school procedures, curriculums, recruitment requirements, and facilities.
          </p>
        </div>

        {/* Accordions */}
        <div className="faq-list reveal">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className={`faq-item glass-card ${isOpen ? 'open' : ''}`}
                onClick={() => toggleFAQ(idx)}
              >
                <div className="faq-question-box">
                  <h3 className="faq-question">{faq.question}</h3>
                  <div className={`faq-chevron-box ${isOpen ? 'rotated' : ''}`}>
                    <ChevronDown size={20} />
                  </div>
                </div>

                <div className="faq-answer-box" style={{ 
                  maxHeight: isOpen ? '250px' : '0px',
                  opacity: isOpen ? 1 : 0
                }}>
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
