"use client"

import React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Code,
  GraduationCap,
  Award,
  Menu,
  X,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Phone,
  Download,
  FileText,
  Database,
  LineChart,
  Bitcoin,
  Heart,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Projects data
  const projects = [
    {
      title: "Cloud-Native Web Application | CSYE 6225",
      description:
        "Production-grade cloud-native web application built end-to-end on AWS — RESTful API with NestJS/TypeScript and PostgreSQL, event-driven email verification via SNS, full infrastructure via Terraform IaC, and zero-downtime CI/CD.",
      detailedDescription:
        "Production-grade cloud-native web application built end-to-end on AWS. Key features include:\n\n- RESTful API with NestJS/TypeScript and PostgreSQL backend\n- Event-driven email verification via SNS → Lambda → Mailgun\n- Full infrastructure provisioned via Terraform IaC across DEV and DEMO accounts\n- Zero-downtime CI/CD with GitHub Actions and Packer AMI builds\n- Security-first architecture with KMS encryption, IAM least-privilege, and HTTPS via ACM + ALB",
      technologies: ["NestJS", "TypeScript", "PostgreSQL", "AWS", "Terraform", "Packer", "GitHub Actions", "Docker", "Lambda", "SNS", "DynamoDB", "KMS"],
      icon: <Code className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti",
    },
    {
      title: "Text-to-SQL Fine-Tuning",
      description:
        "Fine-tuned language models for natural language to SQL query generation, enabling non-technical users to query databases using plain English.",
      detailedDescription:
        "A machine learning project focused on fine-tuning language models to convert natural language queries into SQL statements. Key features include:\n\n- Fine-tuned transformer models for text-to-SQL conversion\n- Trained on benchmark datasets for SQL query generation\n- Implemented evaluation metrics for query accuracy\n- Built inference pipeline for real-time query generation\n- Optimized model performance for complex nested queries",
      technologies: ["Python", "PyTorch", "Transformers", "SQL", "NLP", "Fine-Tuning"],
      icon: <Database className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti",
    },
    {
      title: "Generative AI Inference Pipeline",
      description:
        "Built a Denoising Diffusion Probabilistic Model (DDPM) from scratch in PyTorch — 62.7M parameter U-Net trained on CIFAR-10, plus a backend inference pipeline benchmarking distilled diffusion models for 13× faster inference.",
      detailedDescription:
        "Built a Denoising Diffusion Probabilistic Model (DDPM) from scratch in PyTorch — no pre-trained weights, no HuggingFace pipelines. Key highlights include:\n\n- Implemented a 62.7M parameter U-Net with sinusoidal timestep embeddings and EMA weight averaging\n- Trained on CIFAR-10 for 500 epochs; loss converged from 1.0 → 0.05\n- Generated images from pure Gaussian noise with recognizable structure and correct color palettes\n- Surveyed 6 foundational papers across consistency distillation, adversarial diffusion distillation, and distribution matching distillation\n- Benchmarked SDXL-Turbo and LCM on a T4 GPU — 13× inference speedup over standard SDXL at 0.79s per image\n- Backend inference pipeline (in progress): async Kafka pub/sub, Redis caching, PostgreSQL job history, S3 storage, Dockerized with GitHub Actions CI/CD and AWS deployment",
      technologies: ["PyTorch", "FastAPI", "Kafka", "Redis", "PostgreSQL", "Docker", "AWS", "HuggingFace", "Python"],
      icon: <Code className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti",
    },
    {
      title: "Tesla Stock Return Prediction & Quant Trading Strategy",
      description:
        "End-to-end quantitative trading strategy for Tesla using Python with regression and ensemble models, achieving superior Sharpe ratio and lowest drawdown compared to benchmarks.",
      detailedDescription:
        "A comprehensive quantitative trading strategy developed for Tesla (TSLA) stock as part of Data Science Engineering Methods & Tools course at Northeastern University. Key features include:\n\n- Built end-to-end trading strategy using Python with multiple regression models and ensemble methods\n- Engineered 50+ financial features including technical indicators, macroeconomic factors, and sentiment analysis\n- Applied PCA and statistical feature selection to optimize model interpretability\n- Implemented trading execution with position sizing, risk management, and volatility adaptation\n- Achieved superior Sharpe ratio and lowest maximum drawdown compared to benchmarks",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Feature Engineering", "Machine Learning"],
      icon: <LineChart className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti/tesla_trading_strategy",
    },
    {
      title: "Mean Reversion Strategy on S&P 500 Stocks",
      description:
        "Quantitative trading strategy using Bollinger Bands and Z-score thresholds, achieving a Sharpe Ratio of 1.8.",
      detailedDescription:
        "A sophisticated quantitative trading strategy implemented on S&P 500 stocks using mean reversion principles. The strategy leverages Bollinger Bands and Z-score thresholds to identify trading opportunities when prices deviate significantly from their historical means. Key achievements include:\n\n- Achieved a Sharpe Ratio of 1.8, indicating strong risk-adjusted returns\n- Implemented backtesting framework to validate strategy performance\n- Developed risk management protocols to limit drawdowns\n- Created automated execution system for trade entries and exits\n- Incorporated market regime detection to adapt to changing market conditions\n- Utilized statistical analysis to optimize parameter selection",
      technologies: ["Python", "Pandas", "NumPy", "Statistical Analysis", "Backtesting", "Data Visualization"],
      icon: <LineChart className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti/Mean_Reversion_Strategy",
    },
    {
      title: "Healthcare Management System",
      description:
        "SQL stored procedures for patient records, staff schedules, and administrative tasks with column-level encryption and Power BI dashboards.",
      detailedDescription:
        "A comprehensive healthcare management system designed to streamline patient record management, staff scheduling, and administrative tasks. The system utilizes SQL stored procedures with column-level encryption to ensure data security and compliance with healthcare regulations. Key features include:\n\n- Patient record management with secure access controls\n- Staff scheduling and resource allocation\n- Administrative task automation\n- Power BI dashboards for data visualization and analytics\n- Encrypted data storage for sensitive patient information\n- Role-based access control for different user types",
      technologies: ["SQL", "Power BI", "Python", "GUI"],
      icon: <Database className="h-12 w-12 text-taupe-600" />,
      githubLink: "https://github.com/ghatoleaakruti/DMDD_Project",
    },
  ]

  // Skills data
  const skills = {
    languages: ["Python", "C++", "Java", "SQL", "R"],
    backend: ["FastAPI", "REST APIs", "Object-Oriented Programming"],
    cloud: ["AWS", "GCP", "Terraform", "Docker", "CI/CD", "Azure SQL"],
    data: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "MongoDB", "Database Design", "Pandas", "NumPy", "Scikit-Learn"],
    tools: ["Git", "Agile", "GitHub Actions", "Packer"],
  }

  // Certifications data
  const certifications = [
    {
      title: "Analyze Data to Answer Questions",
      provider: "Google",
      date: "February 2025",
      category: "Data Analytics",
    },
    {
      title: "Data Analysis with R Programming",
      provider: "Google",
      date: "February 2025",
      category: "Data Analytics",
    },
    {
      title: "Process Data From Dirty to Clean",
      provider: "Google",
      date: "February 2025",
      category: "Data Analytics",
    },
    {
      title: "Share Data Through the Art of Visualization",
      provider: "Google",
      date: "February 2025",
      category: "Data Analytics",
    },
    {
      title: "Prepare Data for Exploration",
      provider: "Google",
      date: "November 2024",
      category: "Data Analytics",
    },
    {
      title: "C++ Templates and the STL",
      provider: "LinkedIn",
      date: "September 2023",
      category: "Programming",
    },
    {
      title: "Introduction to Data Structures and Algorithms in C++",
      provider: "Pluralsight",
      date: "September 2023",
      category: "Programming",
    },
    {
      title: "Learning C++",
      provider: "LinkedIn",
      date: "September 2023",
      category: "Programming",
    },
    {
      title: "Complete Introduction to C++ Programming",
      provider: "Udemy",
      date: "April 2021",
      category: "Programming",
    },
  ]

  return (
    <div className="min-h-screen bg-cream-100 text-brown-800 relative overflow-hidden">
      {/* Particle effect background */}
      <div className="absolute inset-0 z-0">
        <div className="stars-container">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <header className="relative z-10 px-6 py-4 flex justify-end items-center">
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-brown-800"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        <nav
          className={`${mobileMenuOpen ? "flex flex-col absolute top-16 right-0 bg-cream-200 p-4 rounded-md shadow-lg" : "hidden"} md:flex md:flex-row md:static md:bg-transparent md:shadow-none gap-6`}
        >
          <Link
            href="#about"
            className="hover:text-taupe-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="#projects"
            className="hover:text-taupe-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Projects
          </Link>
          <Link
            href="#certifications"
            className="hover:text-taupe-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Certifications
          </Link>
          <Link
            href="#contact"
            className="hover:text-taupe-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="#volunteering"
            className="hover:text-taupe-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Volunteering
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="px-6 py-20 md:py-32 max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-brown-800">Hello I'm</span>
            <br />
            <span className="bg-gradient-to-r from-taupe-600 to-sand-500 text-transparent bg-clip-text">
              Aakruti Ghatole
            </span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6 text-brown-600">
            Software Engineer | Python · C++ · Cloud Systems | MS Information Systems @ Northeastern
          </p>
          <p className="text-md md:text-lg max-w-2xl mb-10 text-brown-600">
            MS Information Systems student at Northeastern, building backend systems at the intersection of software 
            engineering, cloud infrastructure, and applied AI. Previously shipped production features in Siemens Solid Edge 
            and built AI Copilot automation pipelines at Foundation EGI. 3 years post-graduation work authorization.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="rounded-full bg-taupe-500 hover:bg-taupe-600 text-white">2+ Years Experience</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="rounded-full border-sand-400 text-brown-700 hover:bg-sand-100 bg-transparent"
                >
                  <Download className="mr-2 h-4 w-4" /> Download CV
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <a href="/cv/aakruti-ghatole-sde.pdf" download className="flex items-center cursor-pointer">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Software Developer CV</span>
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/cv/aakruti-ghatole-da.pdf" download className="flex items-center cursor-pointer">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Data Analyst CV</span>
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/cv/aakruti-ghatole-blockchain.pdf" download className="flex items-center cursor-pointer">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Blockchain CV</span>
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="px-6 py-20 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-square max-w-md mx-auto md:mx-0 overflow-hidden rounded-lg shadow-md">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0191-dYkrwd9tlgdqStypPyU6gmjHCLcceM.jpeg"
                alt="Aakruti Ghatole"
                width={400}
                height={400}
                className="object-cover object-top"
                priority
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-brown-800">About Me</h2>
              <div className="space-y-4 text-brown-600">
                <p>
                  I'm a software engineer and MS Information Systems student at Northeastern University, Boston, with a 
                  background that sits at an unusual intersection — mechanical engineering, enterprise CAD software, and 
                  cloud-native backend systems.
                </p>
                <p>
                  I spent two years at Siemens Digital Industries Software shipping production features and automated 
                  testing infrastructure for Solid Edge, a CAD product used by engineers worldwide. At Foundation EGI, 
                  I built Python-based CAD automation tools using NX Open, managed cloud data pipelines on Google Cloud, 
                  and contributed to a prototype AI Copilot system for engineering design workflows.
                </p>
                <p>
                  Right now I'm building cloud-native backend infrastructure on AWS using Terraform, deepening my system 
                  design fundamentals, and exploring open source contribution through GSoC 2026 with FreeCAD. I'm looking 
                  for full-time Backend Software Engineer or Data Engineer roles starting August–December 2026, with 3 years 
                  of post-graduation work authorization.
                </p>
              </div>

              <div className="mt-10">
                <div className="mt-10 space-y-8">
                  {/* Skills Section */}
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-brown-800 flex items-center gap-2">
                      <Code size={20} /> Skills
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium">Languages</h4>
                        <p className="text-sm text-brown-600">{skills.languages.join(" · ")}</p>
                      </div>
                      <div>
                        <h4 className="font-medium">Backend & APIs</h4>
                        <p className="text-sm text-brown-600">{skills.backend.join(" · ")}</p>
                      </div>
                      <div>
                        <h4 className="font-medium">Cloud & Infrastructure</h4>
                        <p className="text-sm text-brown-600">{skills.cloud.join(" · ")}</p>
                      </div>
                      <div>
                        <h4 className="font-medium">Data & Databases</h4>
                        <p className="text-sm text-brown-600">{skills.data.join(" · ")}</p>
                      </div>
                      <div>
                        <h4 className="font-medium">Tools & DevOps</h4>
                        <p className="text-sm text-brown-600">{skills.tools.join(" · ")}</p>
                      </div>
                    </div>
                  </div>

                  {/* Education Section */}
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-brown-800 flex items-center gap-2">
                      <GraduationCap size={20} /> Education
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium">Northeastern University, Boston, MA</h4>
                        <p className="text-sm text-brown-500">
                          Master of Science in Information Systems (Sept 2024 – Dec 2026)
                        </p>
                        <ul className="text-sm text-brown-600 list-disc pl-5 mt-1">
                          <li>
                            Courses: Application Development in Java, Database Management in SQL, Data Structures and
                            Algorithms, Financial Modelling
                          </li>
                          <li>Graduate Student Government Senator (Feb 2025 – Present)</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium">Cummins College of Engineering for Women, Pune</h4>
                        <p className="text-sm text-brown-500">
                          Bachelor of Technology in Mechanical Engineering (Aug 2018 – June 2022)
                        </p>
                        <ul className="text-sm text-brown-600 list-disc pl-5 mt-1">
                          <li>
                            Relevant Courses: Introduction to Cybersecurity, C/C++ Programming, Engineering Design
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Certifications Section */}
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-brown-800 flex items-center gap-2">
                      <Award size={20} /> Recent Certifications
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <span className="font-medium">Google Data Analytics Professional Certificate</span>
                            <span className="text-brown-500"> - In Progress (2024-2025)</span>
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">Advanced C++ Programming</span>
                            <span className="text-brown-500"> - Pluralsight & LinkedIn (2023)</span>
                          </div>
                        </div>
                        <p className="text-xs text-brown-500 mt-2">
                          View complete list in the Certifications section below
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center text-brown-800">Professional Experience</h2>
          <div className="space-y-8">
            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">AI Research and Development Intern</h3>
                  <p className="text-brown-600">Foundation EGI, Boston, MA (Hybrid)</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Jul 2025 – Dec 2025</p>
              </div>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>
                  Built and deployed Python-based NX Open automation scripts that reduced manual CAD data verification
                  time by 40%, improving workflow reliability for AI Copilot integration.
                </li>
                <li>
                  Engineered augmented synthetic datasets using Siemens NX, boosting model training diversity by 3x and
                  enhancing Copilot performance on edge-case engineering design scenarios.
                </li>
                <li>
                  Managed cloud-based AI pipelines on Google Cloud, automating data workflows and reducing pipeline
                  execution times by 25% through optimized storage and parallel processing.
                </li>
                <li>
                  Researched agentic AI integration and PMI/CAD interoperability, contributing to a modular AI
                  architecture that improved engineering data interpretation accuracy by 15% in prototype evaluations.
                </li>
              </ul>
              <div className="mt-3">
                <span className="text-sm text-brown-500 font-medium">Skills: </span>
                <span className="text-sm text-brown-600">
                  Python, Google Cloud, AI/ML, Automation, Synthetic Data Generation
                </span>
              </div>
            </div>

            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">Associate Software Developer</h3>
                  <p className="text-brown-600">Siemens Digital Industries Software, Pune, India</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Dec 2023 – Aug 2024</p>
              </div>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>
                  Implemented new features within the Function Configuration Framework (FCF) in C++, enhancing Solid Edge 
                  Draft and Part environments with a 20% increase in responsiveness and usability.
                </li>
                <li>
                  Reduced QA and customer-reported issues by 15% by resolving bugs across core UI components, maintaining 
                  product reliability across release cycles.
                </li>
                <li>
                  Designed and executed automated test cases, reducing manual QA time by 25% and accelerating release cycles.
                </li>
                <li>
                  Took ownership of both feature development and quality assurance within the same release cycle, shipping 
                  reliable software consistently.
                </li>
              </ul>
              <div className="mt-3">
                <span className="text-sm text-brown-500 font-medium">Skills: </span>
                <span className="text-sm text-brown-600">C++, COM, Software Development, Automated Testing, Agile</span>
              </div>
            </div>

            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">Graduate Training Engineer (GTE)</h3>
                  <p className="text-brown-600">Siemens Digital Industries Software, Pune, India</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Jul 2022 – Dec 2023</p>
              </div>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>
                  Collaborated with team TMinus 1 on resolving customer-reported PRs and QA-tested defects, reducing issues 
                  by 15% across sprint cycles.
                </li>
                <li>
                  Implemented the Feature Control Frame Auxiliary Frame Indicator feature end-to-end across UI and backend 
                  in C++, shipping a named customer-facing enhancement to a live product.
                </li>
                <li>
                  Designed automated testing procedures to prevent regressions across releases, improving test coverage and 
                  supporting faster releases.
                </li>
                <li>
                  Researched and prototyped upcoming Solid Edge features, contributing to the product roadmap through 
                  technical exploration.
                </li>
                <li>
                  Worked within Agile development workflows across sprint planning, iterative delivery, and cross-functional 
                  collaboration.
                </li>
              </ul>
              <div className="mt-3">
                <span className="text-sm text-brown-500 font-medium">Skills: </span>
                <span className="text-sm text-brown-600">
                  Agile Methodologies, Object-Oriented Programming (OOP), C++, COM
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Volunteering Section */}
        <section id="volunteering" className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center text-brown-800">Volunteering & Leadership</h2>
          <div className="space-y-8">
            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">Vice President of Technology</h3>
                  <p className="text-brown-600">Graduate Student Government — Northeastern University</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">May 2026 – Present</p>
              </div>
              <p className="text-brown-600 mb-3">
                Elected as VP of Technology for the 2026–2027 term, leading technology initiatives for the graduate student body at Northeastern University. Responsible for evaluating and modernizing GSG&apos;s internal tools and systems, and for building student-facing technology that improves access to graduate resources and programming.
              </p>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>
                  Leading technology strategy for GSG, overseeing internal tooling, digital infrastructure, and student-facing systems serving the Northeastern graduate community
                </li>
                <li>
                  Identifying opportunities to modernize how GSG operates — from communications and event coordination to data and resource accessibility
                </li>
                <li>
                  Building on two semesters as a Programs & Operations Senator to bring both operational context and technical perspective to the executive board
                </li>
              </ul>
            </div>
            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">Senator, Programs & Operations</h3>
                  <p className="text-brown-600">Graduate Student Government — Northeastern University</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Feb 2025 – Present</p>
              </div>
              <p className="text-brown-600 mb-3">
                Serving as a Programs & Operations Senator, contributing to graduate student community building through event planning, operational support, and campus governance at Northeastern University.
              </p>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>
                  Coordinated and supported 7+ GSG events including Five Minute Mixer, Graduate Masquerade, Pawsitive Vibes Only, Career Week, Fall Brunch, Murder Mystery, and Impact Symposium — spanning networking, wellness, and professional development
                </li>
                <li>
                  Led planning and execution of large-scale events, managing logistics, outreach, cross-team communication, and on-site coordination for 100+ graduate students
                </li>
                <li>
                  Contributed to GSG governance by interviewing and selecting prospective senators for Spring 2026 recruitment cycle
                </li>
                <li>
                  Managed expense reports, reimbursements, and budget tracking across multiple campus events ensuring compliance with university finance policies
                </li>
              </ul>
              <div className="mt-4 pt-4 border-t border-brown-300">
                <p className="text-brown-700">
                  <strong>Recognized as Senator of the Month — October 2025</strong> for active participation and leadership in graduate student initiatives
                </p>
              </div>
            </div>

            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">
                    Siemens Mainstream Engineering Family Day Event 2024
                  </h3>
                  <p className="text-brown-600">Siemens Digital Industries Software</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Dec 2023 – Mar 2024</p>
              </div>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>Worked with the team to plan the Family Day event for the department.</li>
                <li>Took charge of organizing and overseeing the planning and execution of various activities.</li>
                <li>
                  Managed arrangements for refreshments and coordinated the distribution of presents or gifts during the
                  event.
                </li>
              </ul>
            </div>

            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">
                    Siemens Mainstream Engineering Family Day Event 2023
                  </h3>
                  <p className="text-brown-600">Siemens Digital Industries Software</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Dec 2022 – Feb 2023</p>
              </div>
              <ul className="text-brown-600 list-disc pl-5 space-y-1">
                <li>Worked with the team to plan the Family Day event for the department.</li>
                <li>Took charge of organizing and overseeing the planning and execution of various activities.</li>
                <li>
                  Managed arrangements for refreshments and coordinated the distribution of presents or gifts during the
                  event.
                </li>
              </ul>
            </div>

            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-brown-800">Leadership Volunteer</h3>
                  <p className="text-brown-600">Youth India Foundation</p>
                </div>
                <p className="text-brown-500 mt-1 md:mt-0">Jul 2020 – Mar 2021</p>
              </div>
              <p className="text-brown-600">
                Served in multiple leadership roles including Assistant National Event Planning Team and Vice President of Maharashtra Outreach, coordinating statewide college outreach across 50+ institutions and supporting national-level event planning and execution.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center text-brown-800">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md hover:shadow-lg transition-all cursor-pointer hover:scale-[1.02]">
                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-cream-100 mx-auto mb-4">
                      {project.icon}
                    </div>
                    <h3 className="text-xl font-bold text-center mb-3 text-brown-800">{project.title}</h3>
                    <p className="text-brown-600 text-center text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-taupe-200 text-taupe-700 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-taupe-200 text-taupe-700 rounded-full text-xs">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                    {project.githubLink && (
                      <div className="text-center">
                        <Link
                          href={project.githubLink}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-taupe-600 hover:text-taupe-800 text-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={16} />
                          <span>View on GitHub</span>
                          <ExternalLink size={12} />
                        </Link>
                      </div>
                    )}
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-brown-800">
                      {project.icon}
                      <span>{project.title}</span>
                    </DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-taupe-200 text-taupe-700 rounded-full text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="text-brown-600 whitespace-pre-line">{project.detailedDescription}</div>
                    {project.githubLink && (
                      <div className="mt-6">
                        <Link
                          href={project.githubLink}
                          target="_blank"
                          className="inline-flex items-center gap-2 text-taupe-600 hover:text-taupe-800"
                        >
                          <Github size={20} />
                          <span>View on GitHub</span>
                          <ExternalLink size={14} />
                        </Link>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center text-brown-800">Certifications</h2>
          <div className="space-y-8">
            {/* Data Analytics & Data Science */}
            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-brown-800 flex items-center gap-2 border-l-4 border-taupe-500 pl-3">
                <Database size={20} /> Data Analytics & Data Science
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications
                  .filter((cert) => cert.category === "Data Analytics" || cert.category === "Data Science")
                  .map((cert, index) => (
                    <div key={index} className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-brown-700">{cert.title}</p>
                        <p className="text-sm text-brown-500">{cert.provider}</p>
                      </div>
                      {cert.date && <p className="text-sm text-brown-400 whitespace-nowrap">{cert.date}</p>}
                    </div>
                  ))}
              </div>
            </div>

            {/* Programming & Software Development */}
            <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-brown-800 flex items-center gap-2 border-l-4 border-sand-500 pl-3">
                <Code size={20} /> Programming & Software Development
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications
                  .filter((cert) => cert.category === "Programming")
                  .map((cert, index) => (
                    <div key={index} className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-brown-700">{cert.title}</p>
                        <p className="text-sm text-brown-500">{cert.provider}</p>
                      </div>
                      {cert.date && <p className="text-sm text-brown-400 whitespace-nowrap">{cert.date}</p>}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center text-brown-800">Get In Touch</h2>
          <div className="bg-cream-200/80 backdrop-blur-sm rounded-lg p-8 shadow-md max-w-2xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-200 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-taupe-600" />
                </div>
                <div>
                  <h3 className="font-medium text-brown-800">Location</h3>
                  <p className="text-brown-600">Boston, MA</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-200 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-taupe-600" />
                </div>
                <div>
                  <h3 className="font-medium text-brown-800">Email</h3>
                  <Link href="mailto:ghatole.a@northeastern.edu" className="text-taupe-600 hover:text-taupe-800">
                    ghatole.a@northeastern.edu
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-200 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-taupe-600" />
                </div>
                <div>
                  <h3 className="font-medium text-brown-800">Phone</h3>
                  <p className="text-brown-600">(857)-351-8805</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-200 flex items-center justify-center">
                  <Linkedin className="h-5 w-5 text-taupe-600" />
                </div>
                <div>
                  <h3 className="font-medium text-brown-800">LinkedIn</h3>
                  <Link
                    href="https://linkedin.com/in/aakruti-ghatole"
                    target="_blank"
                    className="text-taupe-600 hover:text-taupe-800"
                  >
                    linkedin.com/in/aakruti-ghatole
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-200 flex items-center justify-center">
                  <Github className="h-5 w-5 text-taupe-600" />
                </div>
                <div>
                  <h3 className="font-medium text-brown-800">GitHub</h3>
                  <Link
                    href="https://github.com/ghatoleaakruti"
                    target="_blank"
                    className="text-taupe-600 hover:text-taupe-800"
                  >
                    github.com/ghatoleaakruti
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-brown-500 border-t border-cream-300">
        <p>© {new Date().getFullYear()} Aakruti Ghatole. All rights reserved.</p>
      </footer>
    </div>
  )
}
