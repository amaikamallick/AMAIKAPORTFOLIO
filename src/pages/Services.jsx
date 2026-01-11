import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';

import WebIcon from '@mui/icons-material/Language';
import MobileIcon from '@mui/icons-material/Smartphone';
import CloudIcon from '@mui/icons-material/Cloud';
import PsychologyIcon from '@mui/icons-material/Psychology';
import BrushIcon from '@mui/icons-material/Brush';
import SchoolIcon from '@mui/icons-material/School';

import styles from '../styles/Services.module.css';

/* Tech Chips Component */
const Tech = ({ items }) => (
  <Box className={styles.tech}>
    {items.map((item, i) => (
      <Chip
        key={i}
        label={item}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
        aria-label={`Technology: ${item}`}
      />
    ))}
  </Box>
);

function Services() {
  const services = [
    {
      title: "Frontend Web Development",
      description:
        "Modern, responsive, and user-friendly websites using clean UI design and optimized frontend technologies.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Material UI'],
      icon: <WebIcon className={styles.icon} />,
      color: styles.blue,
      category: "Frontend Development"
    },
    {
      title: "Mobile App Development",
      description:
        "Cross-platform mobile applications with smooth performance and intuitive UI using React Native and Expo.",
      tech: ['React Native', 'Expo', 'Android', 'iOS'],
      icon: <MobileIcon className={styles.icon} />,
      color: styles.green,
      category: "Mobile Development"
    },
    {
      title: "Backend & Database Basics",
      description:
        "Backend APIs, authentication systems, and database integration for scalable applications.",
      tech: ['Node.js', 'Express', 'MongoDB', 'Firebase'],
      icon: <CloudIcon className={styles.icon} />,
      color: styles.purple,
      category: "Backend Development"
    },
    {
      title: "AI & Smart Projects",
      description:
        "AI-based learning projects, automation scripts, and intelligent features using Python and ML basics.",
      tech: ['Python', 'Machine Learning', 'AI Basics'],
      icon: <PsychologyIcon className={styles.icon} />,
      color: styles.orange,
      category: "Artificial Intelligence"
    },
    {
      title: "UI Design & Drawing",
      description:
        "Creative UI design, wireframes, and digital or hand-drawn illustrations for websites and mobile apps.",
      tech: ['UI Design', 'Figma', 'Drawing', 'Creativity'],
      icon: <BrushIcon className={styles.icon} />,
      color: styles.dark,
      category: "Design & Creativity"
    },
    {
      title: "Student Mentorship & Project Help",
      description:
        "Guidance for students in coding fundamentals, real-world projects, Git, and final year project support.",
      tech: ['Git', 'Project Guidance', 'Debugging'],
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.red,
      category: "Mentorship"
    }
  ];

  const metaDescription =
    "Services by Amaika Mallick include frontend development, mobile apps, backend basics, AI projects, UI design & drawing, and student mentorship.";

  const allKeywords = Array.from(
    new Set(services.flatMap(service => service.tech))
  ).join(', ');

  return (
    <>
      <Helmet>
        <title>Services | Amaika Mallick</title>
        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content={`Amaika Mallick services, ${allKeywords}, web development, mobile apps, AI projects, UI design, drawing`}
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Services | Amaika Mallick" />
        <meta
          property="og:description"
          content="Frontend, mobile apps, AI projects, creative UI design, drawing, and student mentorship services."
        />
        <meta property="og:url" content="https://amaikamallick.com/services" />

        {/* Canonical */}
        <link rel="canonical" href="https://amaikamallick.com/services" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Amaika Mallick",
            "url": "https://amaikamallick.com",
            "jobTitle": "Web Developer & Student Mentor",
            "knowsAbout": services.map(s => s.category)
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Services
        </Typography>

        <Typography className={styles.subtitle}>
          Building smart, creative, and student-friendly digital solutions
        </Typography>

        <Box className={styles.cards}>
          {services.map((service, index) => (
            <Card
              key={index}
              className={`${styles.card} ${service.color}`}
              itemScope
              itemType="https://schema.org/Service"
            >
              <CardContent>
                <div aria-hidden="true">{service.icon}</div>

                <Typography className={styles.cardTitle} itemProp="name">
                  {service.title}
                </Typography>

                <Typography className={styles.text} itemProp="description">
                  {service.description}
                </Typography>

                <Tech items={service.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Services;
