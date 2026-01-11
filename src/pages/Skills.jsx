import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import BuildIcon from '@mui/icons-material/Build';
import BrushIcon from '@mui/icons-material/Brush';

import styles from '../styles/Skills.module.css';

/* ================= TECHNICAL SKILLS ================= */
const technicalSkills = [
  { name: 'HTML', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'CSS', level: 85, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'JavaScript', level: 80, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React', level: 78, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Material UI', level: 75, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Bootstrap', level: 80, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Basic Python', level: 65, icon: <CodeIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'MySQL (Basics)', level: 60, icon: <StorageIcon className={styles.skillIcon} />, category: 'Database' },
  { name: 'Git & GitHub', level: 75, icon: <CodeIcon className={styles.skillIcon} />, category: 'Tools' },
];

/* ================= PROFESSIONAL + CREATIVE SKILLS ================= */
const professionalSkills = [
  { name: 'Problem Solving', level: 80, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Teamwork', level: 85, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Communication', level: 75, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Time Management', level: 80, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Adaptability', level: 85, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Drawing & Sketching', level: 90, icon: <BrushIcon className={styles.skillIcon} /> },
];

/* ================= TOOLS ================= */
const toolsAndPlatforms = [
  { name: 'VS Code' },
  { name: 'GitHub' },
  { name: 'Figma (Basic)' },
  { name: 'Chrome DevTools' },
  { name: 'Windows / Linux' },
];

function Skills() {

  const metaDescription =
    "Skills of Amaika Mallick include HTML, CSS, JavaScript, React, frontend development, drawing, teamwork, and problem-solving abilities.";

  return (
    <>
      <Helmet>
        <title>Skills | Amaika Mallick – Web Development Intern</title>
        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content="Amaika Mallick skills, web development intern skills, HTML CSS JavaScript React, drawing skill, student portfolio"
        />
        <meta name="author" content="Amaika Mallick" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h2" className={styles.title}>
          My Skills
        </Typography>

        <Typography className={styles.subtitle}>
          Technical skills, professional strengths, and creative abilities
        </Typography>

        {/* ========= TECHNICAL SKILLS ========= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <CodeIcon /> Technical Skills
          </Typography>

          <Box className={styles.skillsList}>
            {technicalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />
                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ========= PROFESSIONAL & CREATIVE SKILLS ========= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <EmojiObjectsIcon /> Professional & Creative Skills
          </Typography>

          <Box className={styles.skillsList}>
            {professionalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  {skill.icon}
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />
                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* ========= TOOLS ========= */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            <BuildIcon /> Tools & Platforms
          </Typography>

          <Box className={styles.tools}>
            {toolsAndPlatforms.map((tool, i) => (
              <Chip
                key={i}
                label={tool.name}
                color="primary"
                className={styles.toolChip}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Skills;
