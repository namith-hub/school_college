import React, { useState, useRef } from 'react';
import { MapPin, Clock, Upload, CheckCircle2, AlertCircle, FileText, ChevronRight } from 'lucide-react';
import './Careers.css';

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    coverLetterText: ""
  });
  
  const [resumeFile, setResumeFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState({ resume: 0, cover: 0 });
  const [uploadStatus, setUploadStatus] = useState({ resume: 'idle', cover: 'idle' }); // idle, uploading, completed, error
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const resumeInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const formSectionRef = useRef(null);

  const vacancies = [
    {
      id: "tgt-math",
      title: "TGT Mathematics Teacher",
      department: "Secondary School (Grades 6-10)",
      type: "Full-Time",
      experience: "3+ Years",
      location: "Main Campus, Bangalore",
      description: "We are seeking an enthusiastic educator to teach secondary mathematics. The ideal candidate should have strong concepts in algebra, geometry, and a track record of applying inquiry-based learning models."
    },
    {
      id: "pgt-comp",
      title: "PGT Computer Science Teacher",
      department: "Senior Secondary / PU College (Grades 11-12)",
      type: "Full-Time",
      experience: "5+ Years",
      location: "Main Campus, Bangalore",
      description: "Responsible for teaching Python scripting, database systems (SQL), and computer networks. Candidates with industrial software experience and a master's in computer science/MCA are highly preferred."
    },
    {
      id: "academic-coord",
      title: "Primary Academic Coordinator",
      department: "Administration",
      type: "Full-Time",
      experience: "8+ Years",
      location: "Global Campus, Bangalore",
      description: "Oversee curriculum alignment, mentor teaching staff, organize educational audits, and design interactive learning aids for primary standards."
    },
    {
      id: "admissions-counselor",
      title: "Admissions Counselor",
      department: "Public Relations",
      type: "Full-Time",
      experience: "2+ Years",
      location: "Main Campus, Bangalore",
      description: "Manage prospective student enquiries, conduct campus orientation tours, coordinate admissions entrance tests, and assist parents with onboarding procedures."
    }
  ];

  const handleApplyClick = (jobTitle) => {
    setSelectedJob(jobTitle);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Simulate file uploading progress
  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (!file) return;

    // Format & size check (limit to 5MB)
    const allowedFormats = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowedFormats.includes(file.type)) {
      alert("Only PDF or DOC/DOCX files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds the 5MB limit.");
      return;
    }

    if (fileType === 'resume') {
      setResumeFile(file);
      setUploadStatus(prev => ({ ...prev, resume: 'uploading' }));
      simulateUpload('resume');
    } else {
      setCoverFile(file);
      setUploadStatus(prev => ({ ...prev, cover: 'uploading' }));
      simulateUpload('cover');
    }
  };

  const simulateUpload = (type) => {
    let prog = 0;
    const interval = setInterval(() => {
      prog += 20;
      setUploadProgress(prev => ({ ...prev, [type]: prog }));
      if (prog >= 100) {
        clearInterval(interval);
        setUploadStatus(prev => ({ ...prev, [type]: 'completed' }));
      }
    }, 150);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!selectedJob) errors.job = "Please select a position";
    if (!formData.qualification.trim()) errors.qualification = "Qualification is required";
    if (!formData.experience) errors.experience = "Experience level is required";
    if (uploadStatus.resume !== 'completed') errors.resume = "Please upload your resume";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call to express/node backend
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 2000);
  };

  const triggerReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      qualification: "",
      experience: "",
      coverLetterText: ""
    });
    setSelectedJob("");
    setResumeFile(null);
    setCoverFile(null);
    setUploadProgress({ resume: 0, cover: 0 });
    setUploadStatus({ resume: 'idle', cover: 'idle' });
    setSubmitSuccess(false);
  };

  return (
    <div className="careers-page">
      {/* Intro Hero Section */}
      <section className="careers-hero">
        <div className="careers-hero-overlay"></div>
        <div className="container careers-hero-container">
          <div className="careers-hero-content reveal">
            <span className="section-tag gold-tag">Work with Us</span>
            <h1 className="careers-title">Shape the Minds of Tomorrow</h1>
            <p className="careers-subtitle">
              Join a dynamic community of educators at Kuvempunagar Educational Institute. We offer a progressive learning environment, structured career pathways, and regular training under global mentorship frameworks.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Kuvempunagar Educational Institute */}
      <section className="section benefits-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Empowering Faculty</span>
            <h2 className="section-title">The Kuvempunagar Educational Institute Learning Environment</h2>
            <p className="section-desc">
              We believe that an inspired teacher is the cornerstone of student success. Here is what we offer to our educators.
            </p>
          </div>

          <div className="benefits-grid reveal">
            <div className="benefit-card glass-card">
              <div className="benefit-icon-box">
                <CheckCircle2 className="benefit-icon" />
              </div>
              <h3>Professional Growth</h3>
              <p>Fully funded national and international training workshops to adopt global pedagogies.</p>
            </div>
            
            <div className="benefit-card glass-card">
              <div className="benefit-icon-box">
                <CheckCircle2 className="benefit-icon" />
              </div>
              <h3>Modern Infrastructure</h3>
              <p>Work in smart classrooms integrated with tech assistants, labs, and interactive spaces.</p>
            </div>

            <div className="benefit-card glass-card">
              <div className="benefit-icon-box">
                <CheckCircle2 className="benefit-icon" />
              </div>
              <h3>Collaborative Culture</h3>
              <p>Team teaching configurations and open-door administration systems for seamless dialogue.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vacancies Section */}
      <section className="section vacancies-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Current Openings</span>
            <h2 className="section-title">Explore Vacant Positions</h2>
            <p className="section-desc">
              Review our current openings. If you don't find a matching role but feel you can add value, apply under the "General Application" option.
            </p>
          </div>

          <div className="vacancies-grid reveal">
            {vacancies.map((job) => (
              <div key={job.id} className="job-card glass-card gold-border-glow">
                <div className="job-header">
                  <div className="job-type-badge">{job.type}</div>
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-dept">{job.department}</p>
                </div>
                
                <p className="job-desc">{job.description}</p>
                
                <div className="job-footer">
                  <div className="job-details-meta">
                    <span className="meta-item"><Clock size={14} /> {job.experience} Exp</span>
                    <span className="meta-item"><MapPin size={14} /> {job.location}</span>
                  </div>
                  <button className="btn btn-primary btn-apply" onClick={() => handleApplyClick(job.title)}>
                    Apply Now <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Form Section */}
      <section ref={formSectionRef} className="section application-section">
        <div className="container">
          <div className="application-container glass-card">
            
            {submitSuccess ? (
              <div className="success-wrapper">
                <div className="success-icon-box pulse-element">
                  <CheckCircle2 className="success-icon" size={60} />
                </div>
                <h2>Application Submitted Successfully!</h2>
                <p>
                  Thank you for applying to Kuvempunagar Educational Institute. Our human resource team is validating your qualifications. We will contact you at <strong>{formData.email}</strong> to schedule an initial interview.
                </p>
                <button className="btn btn-gold btn-reset" onClick={triggerReset}>
                  Submit Another Application
                </button>
              </div>
            ) : (
              <>
                <div className="form-header">
                  <h2>Faculty Recruitment Portal</h2>
                  <p>Complete the application form and upload your professional credentials. All fields marked with * are required.</p>
                </div>

                <form onSubmit={handleSubmit} className="recruitment-form">
                  <div className="form-grid">
                    
                    {/* Position Applied For */}
                    <div className="form-group span-2">
                      <label className="form-label">Position Applied For *</label>
                      <select 
                        className={`form-control ${formErrors.job ? 'error-border' : ''}`}
                        value={selectedJob} 
                        onChange={(e) => {
                          setSelectedJob(e.target.value);
                          if (formErrors.job) setFormErrors(prev => ({ ...prev, job: "" }));
                        }}
                      >
                        <option value="">Select a vacant role...</option>
                        {vacancies.map(job => (
                          <option key={job.id} value={job.title}>{job.title}</option>
                        ))}
                        <option value="General Academic Role">General Application (Academic Faculty)</option>
                        <option value="General Administrative Role">General Application (Administrative / Staff)</option>
                      </select>
                      {formErrors.job && <span className="error-text"><AlertCircle size={14} /> {formErrors.job}</span>}
                    </div>

                    {/* Full Name */}
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input 
                        type="text" 
                        name="fullName"
                        className={`form-control ${formErrors.fullName ? 'error-border' : ''}`}
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleInputChange}
                      />
                      {formErrors.fullName && <span className="error-text"><AlertCircle size={14} /> {formErrors.fullName}</span>}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        className={`form-control ${formErrors.email ? 'error-border' : ''}`}
                        placeholder="john.doe@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                      {formErrors.email && <span className="error-text"><AlertCircle size={14} /> {formErrors.email}</span>}
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                      <label className="form-label">Contact Number *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        className={`form-control ${formErrors.phone ? 'error-border' : ''}`}
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                      {formErrors.phone && <span className="error-text"><AlertCircle size={14} /> {formErrors.phone}</span>}
                    </div>

                    {/* Qualification */}
                    <div className="form-group">
                      <label className="form-label">Highest Qualification *</label>
                      <input 
                        type="text" 
                        name="qualification"
                        className={`form-control ${formErrors.qualification ? 'error-border' : ''}`}
                        placeholder="e.g. M.Sc. Mathematics, B.Ed."
                        value={formData.qualification}
                        onChange={handleInputChange}
                      />
                      {formErrors.qualification && <span className="error-text"><AlertCircle size={14} /> {formErrors.qualification}</span>}
                    </div>

                    {/* Experience */}
                    <div className="form-group span-2">
                      <label className="form-label">Teaching Experience (Years) *</label>
                      <select 
                        name="experience"
                        className={`form-control ${formErrors.experience ? 'error-border' : ''}`}
                        value={formData.experience}
                        onChange={handleInputChange}
                      >
                        <option value="">Select experience bracket...</option>
                        <option value="Fresher">Fresher / Less than 1 year</option>
                        <option value="1-3">1 - 3 Years</option>
                        <option value="3-5">3 - 5 Years</option>
                        <option value="5-8">5 - 8 Years</option>
                        <option value="8+">8+ Years</option>
                      </select>
                      {formErrors.experience && <span className="error-text"><AlertCircle size={14} /> {formErrors.experience}</span>}
                    </div>

                    {/* Resume Upload */}
                    <div className="form-group">
                      <label className="form-label">Resume / CV * (PDF, DOC, DOCX - Max 5MB)</label>
                      <div className="upload-container" onClick={() => resumeInputRef.current.click()}>
                        <input 
                          type="file" 
                          ref={resumeInputRef}
                          style={{ display: 'none' }}
                          onChange={(e) => handleFileChange(e, 'resume')}
                          accept=".pdf,.doc,.docx"
                        />
                        {uploadStatus.resume === 'idle' && (
                          <div className="upload-placeholder">
                            <Upload className="upload-icon" />
                            <span>Click to upload Resume</span>
                          </div>
                        )}
                        {uploadStatus.resume === 'uploading' && (
                          <div className="upload-progress-box">
                            <div className="upload-spinner"></div>
                            <span>Uploading resume: {uploadProgress.resume}%</span>
                          </div>
                        )}
                        {uploadStatus.resume === 'completed' && (
                          <div className="upload-complete-box">
                            <FileText className="uploaded-file-icon" />
                            <div className="uploaded-file-details">
                              <span className="file-name">{resumeFile?.name}</span>
                              <span className="file-size">{(resumeFile?.size / (1024 * 1024)).toFixed(2)} MB</span>
                            </div>
                            <CheckCircle2 className="file-checked-icon" />
                          </div>
                        )}
                      </div>
                      {formErrors.resume && <span className="error-text"><AlertCircle size={14} /> {formErrors.resume}</span>}
                    </div>

                    {/* Cover Letter Upload */}
                    <div className="form-group">
                      <label className="form-label">Cover Letter (Optional - Max 5MB)</label>
                      <div className="upload-container" onClick={() => coverInputRef.current.click()}>
                        <input 
                          type="file" 
                          ref={coverInputRef}
                          style={{ display: 'none' }}
                          onChange={(e) => handleFileChange(e, 'cover')}
                          accept=".pdf,.doc,.docx"
                        />
                        {uploadStatus.cover === 'idle' && (
                          <div className="upload-placeholder">
                            <Upload className="upload-icon" />
                            <span>Click to upload Cover Letter</span>
                          </div>
                        )}
                        {uploadStatus.cover === 'uploading' && (
                          <div className="upload-progress-box">
                            <div className="upload-spinner"></div>
                            <span>Uploading cover letter: {uploadProgress.cover}%</span>
                          </div>
                        )}
                        {uploadStatus.cover === 'completed' && (
                          <div className="upload-complete-box">
                            <FileText className="uploaded-file-icon" />
                            <div className="uploaded-file-details">
                              <span className="file-name">{coverFile?.name}</span>
                              <span className="file-size">{(coverFile?.size / (1024 * 1024)).toFixed(2)} MB</span>
                            </div>
                            <CheckCircle2 className="file-checked-icon" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Motivation Statement */}
                    <div className="form-group span-2">
                      <label className="form-label">Why do you want to join Kuvempunagar Educational Institute? (Optional)</label>
                      <textarea 
                        name="coverLetterText"
                        rows="5"
                        className="form-control"
                        placeholder="Detail your educational philosophy and how you plan to contribute to our student learning model..."
                        value={formData.coverLetterText}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>

                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-gold btn-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="btn-spinner"></div> Submitting Profile...
                      </>
                    ) : "Submit Recruitment Application"}
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      </section>
    </div>
  );
}
