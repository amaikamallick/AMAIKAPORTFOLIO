import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Amaika Mallick | Web Development Intern</title>

        <meta
          name="description"
          content="Learn about Amaika Mallick, a Web Development Intern and Information Science & Telecommunication student at Gangadhar Meher University (2023–2026)."
        />

        <meta
          name="keywords"
          content="Amaika Mallick, Web Development Intern, Gangadhar Meher University, B.Sc IST, Indian Web Developer, Student Developer"
        />

        <meta name="author" content="Amaika Mallick" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Amaika Mallick" />
        <meta
          property="og:description"
          content="Web Development Intern and B.Sc. IST student at Gangadhar Meher University with a strong interest in modern web technologies."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Amaika Mallick Portfolio" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Amaika Mallick | Web Development Intern" />
        <meta
          name="twitter:description"
          content="Aspiring web developer pursuing B.Sc. IST at Gangadhar Meher University."
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>

        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Amaika Mallick
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          Web Development Intern
        </Typography>

        {/* Biography */}
        <Typography id={styles.bioPara1} className={styles.bio}>
          Amaika Mallick (born 10 November 2004) is an Indian Web Development Intern
          and aspiring software professional. She is currently pursuing her
          undergraduate studies in Information Science & Telecommunication and is
          actively developing practical skills in modern web technologies.
        </Typography>

        <Typography id={styles.bioPara2} className={styles.bio}>
          She is enrolled in the Bachelor of Science in Information Science &
          Telecommunication (B.Sc. IST) program at Gangadhar Meher University,
          Sambalpur, with an academic duration from 2023 to 2026. Her academic
          journey focuses on building a strong foundation in computing, networking,
          and web-based systems.
        </Typography>

        <Typography id={styles.bioPara3} className={styles.bio}>
          Alongside her studies, Amaika works as a Web Development Intern, where she
          gains hands-on experience in frontend and backend development, responsive
          design, and real-world project implementation. She is highly motivated to
          grow as a professional developer and contribute to impactful digital
          solutions.
        </Typography>

        {/* Cards */}
        <Box id={styles.cardsWrapper} className={styles.cardContainer}>

          {/* Professional Role */}
          <Card id={styles.professionalRoleCard} className={styles.card}>
            <CardContent>
              <Typography
                id={styles.professionalRoleTitle}
                variant="h6"
                className={styles.cardTitle}
              >
                Professional Role
              </Typography>

              <Typography
                id={styles.professionalRoleText}
                className={styles.cardText}
              >
                Amaika Mallick currently serves as a Web Development Intern, where
                she works on designing and developing web interfaces, implementing
                core functionality, and learning industry-standard development
                practices. Her role emphasizes practical exposure to modern tools,
                frameworks, and collaborative development workflows.
              </Typography>
            </CardContent>
          </Card>

          {/* Academic Background */}
          <Card id={styles.academicCard} className={styles.card}>
            <CardContent>
              <Typography
                id={styles.academicTitle}
                variant="h6"
                className={styles.cardTitle}
              >
                Academic Background
              </Typography>

              <Typography
                id={styles.academicText}
                className={styles.cardText}
              >
                Amaika Mallick is pursuing a Bachelor of Science in Information
                Science & Telecommunication (B.Sc. IST) at Gangadhar Meher University
                from 2023 to 2026. Her academic interests include web development,
                computer networks, information systems, and emerging digital
                technologies.
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;
