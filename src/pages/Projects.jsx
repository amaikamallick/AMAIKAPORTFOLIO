import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Link
} from '@mui/material';

import LanguageIcon from '@mui/icons-material/Language';
import SchoolIcon from '@mui/icons-material/School';
import StorageIcon from '@mui/icons-material/Storage';
import ArticleIcon from '@mui/icons-material/Article';
import GroupIcon from '@mui/icons-material/Group';

import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website showcasing my skills, projects, and contact information.",
      tech: ['React', 'MUI', 'CSS', 'JavaScript'],
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Student Management System (Mini Project)",
      description:
        "A basic student management system developed as part of academic learning to manage student records.",
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.green
    },
    {
      title: "Web Development Internship Projects",
      description:
        "Worked on real-world web pages, UI components, and responsive layouts during my web development internship.",
      tech: ['React', 'Bootstrap', 'Git'],
      icon: <GroupIcon className={styles.icon} />,
      color: styles.purple
    },
    {
      title: "Database Practice Projects",
      description:
        "Hands-on practice projects focused on basic database concepts, CRUD operations, and data handling.",
      tech: ['MySQL', 'SQL', 'Data Modeling'],
      icon: <StorageIcon className={styles.icon} />,
      color: styles.orange
    },
    {
      title: "Academic Assignments & Case Studies",
      description:
        "Completed multiple academic assignments and case studies related to information systems and web technologies.",
      tech: ['Documentation', 'Research', 'Presentation'],
      icon: <ArticleIcon className={styles.icon} />,
      color: styles.gray
    }
  ];

  const metaDescription = `Projects by Amaika Mallick including personal portfolio, internship work, academic projects, and web development practice work.`;

  return (
    <>
      <Helmet>
        <title>Projects | Amaika Mallick</title>

        <meta name="description" content={metaDescription} />

        <meta
          name="keywords"
          content="Amaika Mallick projects, web development intern projects, student portfolio, React projects, academic projects"
        />

        <meta name="author" content="Amaika Mallick" />
        <meta name="robots" content="index, follow" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Projects Portfolio - Amaika Mallick",
            "description": "Collection of academic and internship projects by Amaika Mallick",
            "numberOfItems": projects.length,
            "itemListElement": projects.map((project, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "CreativeWork",
                "name": project.title,
                "description": project.description,
                "keywords": project.tech.join(", "),
                "author": {
                  "@type": "Person",
                  "name": "Amaika Mallick"
                }
              }
            }))
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Projects & Work
        </Typography>

        <Typography className={styles.subtitle}>
          Academic projects, internship work, and web development practice
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`${styles.card} ${project.color}`}
            >
              <CardContent>
                {project.icon}

                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>

                <Typography className={styles.text}>
                  {project.description}
                </Typography>

                <TechStack tech={project.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Projects;
