import { motion } from 'framer-motion';
import styles from '../styles/ResumePage.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const ResumePage = () => {
  return (
    <div className={styles.container}>
      {/* Left side: JSON-style code view */}
      <motion.div
        className={styles.codePanel}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={styles.line} variants={itemVariants}>
          {'{'} <span className={styles.comment}>// resume.json</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"name"</span>:{' '}
          <span className={styles.string}>"Josh Gimenes"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"title"</span>:{' '}
          <span className={styles.string}>"Software Developer"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"location"</span>:{' '}
          <span className={styles.string}>"Northern Utah"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"education"</span>: {'{'}
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"degree"</span>:{' '}
          <span className={styles.string}>"B.S. Computer Science"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"school"</span>:{' '}
          <span className={styles.string}>"Utah Valley University"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"gpa"</span>:{' '}
          <span className={styles.number}>3.96</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"cert"</span>:{' '}
          <span className={styles.string}>"Mobile Dev - MTECH"</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;{'}'},
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"experience"</span>: [
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;{'{'}
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"role"</span>:{' '}
          <span className={styles.string}>"Software Contractor"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"company"</span>:{' '}
          <span className={styles.string}>"Stryker"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"focus"</span>:{' '}
          <span className={styles.string}>"Voice command & NLP for surgical apps"</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;{'}'},
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;{'{'}
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.key}>"highlights"</span>: [
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <span className={styles.string}>"Multiplayer games"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <span className={styles.string}>"Mobile applications"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <span className={styles.string}>"Backend systems"</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;]
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;{'}'}
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;],
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"skills"</span>: [
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"JavaScript"</span>,{' '}
          <span className={styles.string}>"TypeScript"</span>,{' '}
          <span className={styles.string}>"Python"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"React"</span>,{' '}
          <span className={styles.string}>"Next.js"</span>,{' '}
          <span className={styles.string}>"Flutter"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"Node.js"</span>,{' '}
          <span className={styles.string}>"NLP"</span>,{' '}
          <span className={styles.string}>"AI/ML"</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;],
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;<span className={styles.key}>"awards"</span>: [
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"JustBuild AI Agents Hackathon — 2nd Place"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"Weber State Hackathon — 2nd Place"</span>,
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.string}>"Time Person of the Year 2006"</span>
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          &nbsp;&nbsp;]
        </motion.p>
        <motion.p className={styles.line} variants={itemVariants}>
          {'}'}
        </motion.p>
      </motion.div>

      {/* Right side: rendered resume card */}
      <motion.div
        className={styles.resumePanel}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className={styles.resumeCard}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1>Josh Gimenes</h1>
            <p className={styles.subtitle}>Software Developer · Northern Utah</p>
          </motion.div>

          <motion.div
            className={styles.section}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2>🎓 Education</h2>
            <div className={styles.entry}>
              <p className={styles.entryTitle}>B.S. Computer Science</p>
              <p className={styles.entryMeta}>Utah Valley University · 3.96 GPA</p>
            </div>
            <div className={styles.entry}>
              <p className={styles.entryTitle}>Mobile Dev Certification</p>
              <p className={styles.entryMeta}>MTECH</p>
            </div>
          </motion.div>

          <motion.div
            className={styles.section}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2>💼 Experience</h2>
            <div className={styles.entry}>
              <p className={styles.entryTitle}>Software Contractor — Stryker</p>
              <p className={styles.entryDesc}>
                Voice command & NLP module for surgical application. Enabling hands-free medical equipment control and enhancing surgeon efficiency in the OR.
              </p>
            </div>
            <div className={styles.entry}>
              <p className={styles.entryTitle}>Previous Roles</p>
              <p className={styles.entryDesc}>
                Built multiplayer games, mobile applications, and backend systems across several companies.
              </p>
            </div>
          </motion.div>

          <motion.div
            className={styles.section}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <h2>🛠 Skills</h2>
            <div className={styles.skills}>
              {[
                'JavaScript', 'TypeScript', 'Python', 'React', 'Next.js',
                'Flutter', 'Node.js', 'NLP', 'AI/ML',
              ].map((skill) => (
                <motion.span
                  key={skill}
                  className={styles.skillTag}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.section}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <h2>🏆 Awards</h2>
            <ul className={styles.awards}>
              <li>JustBuild AI Agents Hackathon — 2nd Place</li>
              <li>Weber State Hackathon — 2nd Place</li>
              <li>Time Person of the Year 2006</li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'Resume' },
  };
}

export default ResumePage;
