'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Hammer,
  Home as HomeIcon,
  Instagram,
  Menu,
  MessageCircle,
  Paintbrush,
  Phone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';


// ============================================================
// CONTACT DETAILS
// Replace these with the real Skycorn Infra details later
// ============================================================

const phone = '+91 98765 43210';
const whatsapp = '919876543210';
const instagram = 'https://instagram.com/skycorninfra';


// ============================================================
// PROJECTS
// Dummy images for now
// Replace these with real Skycorn Infra project photos later
// ============================================================

const projects = [
  {
    title: 'Mumbai High-Rise Construction',
    type: 'Construction',
    image:
      'https://images.pexels.com/photos/20591230/pexels-photo-20591230.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Building Exterior Painting',
    type: 'Painting',
    image:
      'https://images.pexels.com/photos/13714499/pexels-photo-13714499.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'High-Rise Maintenance',
    type: 'Maintenance',
    image:
      'https://images.pexels.com/photos/13718311/pexels-photo-13718311.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Facade Repair & Restoration',
    type: 'Repair',
    image:
      'https://images.pexels.com/photos/37536337/pexels-photo-37536337.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Wall Plaster Repair',
    type: 'Repair',
    image:
      'https://images.pexels.com/photos/37818741/pexels-photo-37818741.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'House Exterior Painting',
    type: 'Painting',
    image:
      'https://images.pexels.com/photos/5493669/pexels-photo-5493669.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Interior Renovation',
    type: 'Interior',
    image:
      'https://images.pexels.com/photos/6474301/pexels-photo-6474301.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Interior Finishing',
    type: 'Interior',
    image:
      'https://images.pexels.com/photos/5493668/pexels-photo-5493668.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'House Repair & Maintenance',
    type: 'Maintenance',
    image:
      'https://images.pexels.com/photos/19995510/pexels-photo-19995510.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Building Painting & Restoration',
    type: 'Painting',
    image:
      'https://images.pexels.com/photos/36096165/pexels-photo-36096165.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Residential Building Work',
    type: 'Construction',
    image:
      'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Home Renovation',
    type: 'Renovation',
    image:
      'https://images.pexels.com/photos/6474341/pexels-photo-6474341.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Leakage Detection & Repair',
    type: 'Leakage',
    image:
      'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Before & After Restoration',
    type: 'Before & After',
    image:
      'https://images.pexels.com/photos/6473966/pexels-photo-6473966.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
];


// ============================================================
// SERVICES
// ============================================================

const services = [
  {
    icon: Building2,
    no: '01',
    title: 'Construction',
    text:
      'Residential and commercial construction with dependable execution, quality materials and clean finishing.',
  },

  {
    icon: Wrench,
    no: '02',
    title: 'Building Maintenance',
    text:
      'Repairs, restoration, plastering and regular maintenance to keep buildings safe and presentable.',
  },

  {
    icon: Paintbrush,
    no: '03',
    title: 'Painting',
    text:
      'Professional interior and exterior painting with proper surface preparation and quality finishing.',
  },

  {
    icon: Droplets,
    no: '04',
    title: 'Leakage Repair',
    text:
      'Identification and repair of leakage, dampness, water damage and affected building surfaces.',
  },

  {
    icon: HomeIcon,
    no: '05',
    title: 'Interior Work',
    text:
      'Interior renovation, wall finishing, false ceiling, painting and practical space improvements.',
  },

  {
    icon: Hammer,
    no: '06',
    title: 'Renovation',
    text:
      'Transforming existing homes and properties through repairs, upgrades and complete renovation work.',
  },
];


// ============================================================
// WHY SKYCORN
// ============================================================

const reasons = [
  [
    'Quality workmanship',
    'Attention to detail from preparation to final finish.',
  ],
  [
    'Reliable service',
    'Clear communication and dependable execution.',
  ],
  [
    'Skilled team',
    'Experienced professionals for different site requirements.',
  ],
  [
    'End-to-end solutions',
    'Construction, maintenance, repair, painting and renovation under one roof.',
  ],
];


// ============================================================
// BEFORE / AFTER
// Dummy examples only
// ============================================================

const transformations = [
  {
    title: 'Building Exterior Restoration',
    before:
      'https://images.pexels.com/photos/37818741/pexels-photo-37818741.jpeg?auto=compress&cs=tinysrgb&w=1400',
    after:
      'https://images.pexels.com/photos/13714499/pexels-photo-13714499.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  {
    title: 'Home Interior Renovation',
    before:
      'https://images.pexels.com/photos/19995510/pexels-photo-19995510.jpeg?auto=compress&cs=tinysrgb&w=1400',
    after:
      'https://images.pexels.com/photos/6474301/pexels-photo-6474301.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },
];


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  const filters = [
    'All',
    'Construction',
    'Maintenance',
    'Painting',
    'Leakage',
    'Repair',
    'Interior',
    'Renovation',
    'Before & After',
  ];

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.type === filter);

  return (
    <main>

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="nav">

        <a
          href="#home"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">
            <Building2 size={18} />
          </span>

          <span className="brand-name">
            <strong>SKYCORN</strong>
            <b>INFRA</b>
          </span>
        </a>


        <button
          className="menu-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>


        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>

          {['About', 'Services', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            className="nav-cta"
            href={`https://wa.me/${whatsapp}?text=Hi%20Skycorn%20Infra,%20I%20would%20like%20to%20discuss%20a%20project.`}
          >
            Get a Quote
            <ArrowUpRight size={16} />
          </a>

        </div>
      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section id="home" className="hero">

        <Image
          className="hero-image"
          src="https://images.pexels.com/photos/20591230/pexels-photo-20591230.jpeg?auto=compress&cs=tinysrgb&w=2200"
          alt="Mumbai high rise construction"
          fill
          priority
          sizes="100vw"
        />

        <div className="hero-overlay" />


        <div className="hero-content wrap">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* VISIBLE BRAND */}

            <div className="hero-brand">

              <span className="hero-brand-mark">
                <Building2 size={26} />
              </span>

              <div>
                <div className="hero-brand-name">
                  SKYCORN
                </div>

                <div className="hero-brand-sub">
                  INFRA
                </div>
              </div>

            </div>


            <p className="eyebrow">
              CONSTRUCTION · MAINTENANCE · PAINTING
            </p>


            <h1>
              Building spaces.
              <br />
              <em>Maintaining excellence.</em>
            </h1>


            <p className="hero-copy">
              Reliable construction, building repair,
              painting, leakage treatment and interior
              renovation for homes and properties across Mumbai.
            </p>


            <div className="actions">

              <a
                className="button light"
                href="#projects"
              >
                View Our Work
                <ArrowUpRight size={18} />
              </a>


              <a
                className="button outline"
                href={`https://wa.me/${whatsapp}?text=Hi%20Skycorn%20Infra,%20I%20would%20like%20a%20quote.`}
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>

            </div>

          </motion.div>

        </div>


        <div className="hero-bottom wrap">

          <span>
            Mumbai · Maharashtra
          </span>

          <span>
            Scroll to explore
            <ChevronDown size={16} />
          </span>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section id="about" className="section about wrap">

        <div className="section-label">
          01 — ABOUT US
        </div>


        <div className="about-grid">

          <div>
            <h2>
              Built on quality.
              <br />
              <span>Driven by craft.</span>
            </h2>
          </div>


          <div>

            <p className="lead">
              Skycorn Infra provides construction,
              building maintenance, repair, renovation
              and professional painting services for
              homes, apartments and commercial properties.
            </p>


            <p>
              From new construction and building repairs
              to leakage treatment, painting and interior
              improvements, our focus is simple:
              <strong>
                {' '}good workmanship, clear communication
                and dependable service.
              </strong>
            </p>


            <a className="text-link" href="#contact">
              Talk to Skycorn Infra
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section id="services" className="section dark">

        <div className="wrap">

          <div className="section-label muted">
            02 — WHAT WE DO
          </div>


          <div className="service-head">

            <h2>
              One team.
              <br />
              <span>Multiple solutions.</span>
            </h2>


            <p>
              From construction to finishing,
              Skycorn Infra helps you build,
              repair, improve and maintain your property.
            </p>

          </div>


          <div className="services-grid">

            {services.map(
              ({ icon: Icon, no, title, text }, index) => (

                <motion.article
                  key={title}
                  className="service-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >

                  <div className="service-top">
                    <span>{no}</span>
                    <Icon size={25} />
                  </div>


                  <h3>{title}</h3>


                  <p>{text}</p>


                  <a href="#contact">
                    Enquire
                    <ArrowUpRight size={16} />
                  </a>

                </motion.article>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <section id="projects" className="section projects wrap">

        <div className="section-label">
          03 — OUR WORK
        </div>


        <div className="projects-head">

          <div>
            <h2>
              Work that speaks
              <br />
              <span>for itself.</span>
            </h2>
          </div>


          <p>
            Explore examples of construction,
            building maintenance, painting,
            repairs, leakage treatment and
            interior renovation.
            <br />
            <br />
            <strong>
              Images are placeholders for now.
            </strong>
          </p>

        </div>


        {/* FILTERS */}

        <div className="filters">

          {filters.map((item) => (

            <button
              key={item}
              className={filter === item ? 'active' : ''}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>

          ))}

        </div>


        {/* PROJECT GRID */}

        <div className="project-grid">

          {visibleProjects.map((project, index) => (

            <motion.article
              layout
              key={project.title}
              className={`project ${
                index === 0 ? 'featured' : ''
              }`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >

              <div className="project-image">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  loading="lazy"
                />


                <div className="project-tag">
                  {project.type}
                </div>

              </div>


              <div className="project-caption">

                <div>

                  <small>
                    {project.type}
                  </small>

                  <h3>
                    {project.title}
                  </h3>

                </div>


                <span>
                  <ArrowUpRight size={19} />
                </span>

              </div>

            </motion.article>

          ))}

        </div>

      </section>


      {/* =====================================================
          BEFORE / AFTER
      ===================================================== */}

      <section className="before-after section">

        <div className="wrap">

          <div className="section-label">
            04 — TRANSFORMATIONS
          </div>


          <div className="before-after-head">

            <div>

              <h2>
                From worn out
                <br />
                <span>to renewed.</span>
              </h2>

            </div>


            <p>
              Repair, restore, repaint and
              transform existing spaces.
            </p>

          </div>


          <div className="before-after-grid">

            {transformations.map((item) => (

              <div
                className="transformation"
                key={item.title}
              >

                <div className="transformation-images">

                  <div className="transformation-image">

                    <Image
                      src={item.before}
                      alt={`${item.title} before`}
                      fill
                      sizes="50vw"
                    />

                    <span className="before-label">
                      BEFORE
                    </span>

                  </div>


                  <div className="transformation-image">

                    <Image
                      src={item.after}
                      alt={`${item.title} after`}
                      fill
                      sizes="50vw"
                    />

                    <span className="after-label">
                      AFTER
                    </span>

                  </div>

                </div>


                <h3>
                  {item.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY SKYCORN
      ===================================================== */}

      <section className="section why">

        <div className="wrap">

          <div className="section-label">
            05 — WHY SKYCORN
          </div>


          <div className="why-grid">

            <div>

              <h2>
                Made to last.
                <br />
                <span>Built to trust.</span>
              </h2>

            </div>


            <div className="reasons">

              {reasons.map(([title, text], index) => (

                <div
                  className="reason"
                  key={title}
                >

                  <div className="reason-no">
                    0{index + 1}
                  </div>


                  <div>

                    <h3>
                      {title}
                    </h3>

                    <p>
                      {text}
                    </p>

                  </div>


                  <CheckCircle2 size={19} />

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROCESS
      ===================================================== */}

      <section className="process dark">

        <div className="wrap">

          <div className="section-label muted">
            06 — OUR PROCESS
          </div>


          <h2 className="process-title">
            Simple from start
            <br />
            <span>to finish.</span>
          </h2>


          <div className="process-grid">

            {[
              [
                '01',
                'Consultation',
                'Tell us about your project and requirements.',
              ],
              [
                '02',
                'Site visit',
                'We understand the space and work involved.',
              ],
              [
                '03',
                'Plan & quote',
                'Scope, materials and estimated cost are discussed.',
              ],
              [
                '04',
                'Execution',
                'Our team carries out the work with regular updates.',
              ],
              [
                '05',
                'Handover',
                'Final inspection and project completion.',
              ],
            ].map(([number, title, description]) => (

              <div className="step" key={number}>

                <span>
                  {number}
                </span>

                <h3>
                  {title}
                </h3>

                <p>
                  {description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          INSTAGRAM
      ===================================================== */}

      <section className="instagram wrap">

        <div className="insta-card">

          <div>

            <div className="insta-icon">
              <Instagram size={22} />
            </div>


            <p className="eyebrow">
              FOLLOW OUR WORK
            </p>


            <h2>
              See what we're
              <br />
              <span>building.</span>
            </h2>


            <p>
              Project updates, site progress,
              painting work and completed
              projects on Instagram.
            </p>


            <a
              className="button dark-button"
              href={instagram}
              target="_blank"
              rel="noreferrer"
            >
              @skycorninfra
              <ArrowUpRight size={17} />
            </a>

          </div>


          <div className="insta-images">

            <Image
              src="https://images.pexels.com/photos/20591230/pexels-photo-20591230.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Mumbai construction"
              width={500}
              height={620}
            />

            <Image
              src="https://images.pexels.com/photos/13714499/pexels-photo-13714499.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Building painting"
              width={500}
              height={620}
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section id="contact" className="contact dark">

        <div className="wrap">

          <div className="section-label muted">
            07 — CONTACT
          </div>


          <div className="contact-grid">

            <div>

              <p className="eyebrow">
                LET'S BUILD SOMETHING TOGETHER.
              </p>


              <h2>
                Have a project
                <br />
                <em>in mind?</em>
              </h2>


              <p className="contact-copy">
                Tell us what you need.
                We'll get back to you to
                understand the project,
                site requirements and
                next steps.
              </p>

            </div>


            <div className="contact-box">

              <a
                href={`tel:${phone.replaceAll(' ', '')}`}
              >

                <Phone size={20} />

                <span>

                  <small>
                    Call us
                  </small>

                  {phone}

                </span>

                <ArrowUpRight size={18} />

              </a>


              <a
                href={`https://wa.me/${whatsapp}?text=Hi%20Skycorn%20Infra,%20I%20would%20like%20to%20discuss%20a%20project.`}
              >

                <MessageCircle size={20} />

                <span>

                  <small>
                    WhatsApp
                  </small>

                  Chat with us

                </span>

                <ArrowUpRight size={18} />

              </a>


              <a href="mailto:skycorninfra@gmail.com">

                <Sparkles size={20} />

                <span>

                  <small>
                    Email
                  </small>

                  skycorninfra@gmail.com

                </span>

                <ArrowUpRight size={18} />

              </a>


              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
              >

                <Instagram size={20} />

                <span>

                  <small>
                    Instagram
                  </small>

                  @skycorninfra

                </span>

                <ArrowUpRight size={18} />

              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="wrap footer-grid">

          <div>

            <a href="#home" className="brand">

              <span className="brand-mark">
                <Building2 size={17} />
              </span>

              <span className="brand-name">
                <strong>SKYCORN</strong>
                <b>INFRA</b>
              </span>

            </a>


            <p>
              Construction · Maintenance · Painting
            </p>

          </div>


          <div className="footer-links">

            <a href="#about">
              About
            </a>

            <a href="#services">
              Services
            </a>

            <a href="#projects">
              Projects
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>


          <div className="footer-right">

            <p>
              Mumbai, Maharashtra
            </p>

            <p>
              © 2026 Skycorn Infra
            </p>

          </div>

        </div>

      </footer>


      {/* =====================================================
          MOBILE CONTACT BAR
      ===================================================== */}

      <div className="mobile-bar">

        <a href={`tel:${phone.replaceAll(' ', '')}`}>
          <Phone size={18} />
          Call
        </a>


        <a href={`https://wa.me/${whatsapp}`}>
          <MessageCircle size={18} />
          WhatsApp
        </a>


        <a href="#contact">
          <Sparkles size={18} />
          Quote
        </a>

      </div>

    </main>
  );
} 