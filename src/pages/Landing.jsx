import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import ScrollAnimation from "../components/animations/ScrollAnimation";
import styles from "../styles/Landing.module.css";
import backVid from "../assets/backVid1.mp4";
import useInView from "../hooks/useInView";
import { useTopBarVisibility } from "../App";
const Landing = () => {
  const [heroRef, heroInView] = useInView(0.3);
  const { setVisible } = useTopBarVisibility();

  useEffect(() => {
    setVisible(!heroInView);
    return () => setVisible(true); // Restore TopBar on unmount
  }, [heroInView, setVisible]);

  return (
    <PageTransition>
      <div className={styles.landing}>
        {/* Hero Section */}
        <section className={styles.hero} ref={heroRef}>
          <video className={styles.video} autoPlay muted loop playsInline>
            <source src={backVid} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Campus Delivery Made Simple
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Connect with fellow students to deliver packages, groceries, and
            more across campus. Save time, earn money, and build community.
          </motion.p>
          <motion.div
            className={styles.ctaButtons}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/login"
              className={`${styles.ctaButton} ${styles.primary}`}
            >
              Post a Trip
            </Link>
            <Link
              to="/login"
              className={`${styles.ctaButton} ${styles.secondary}`}
            >
              Post a Request
            </Link>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <ScrollAnimation animation="fadeUp">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Why Choose Us</h2>
              <p className={styles.sectionDescription}>
                Our platform offers everything you need for seamless campus
                delivery
              </p>
            </div>
            <div className={styles.featuresGrid}>
              <ScrollAnimation animation="scaleUp" delay={0.2}>
                <div className={styles.featureCard}>
                  <div className={styles.featureIcon}>🚚</div>
                  <h3 className={styles.featureTitle}>Easy Delivery</h3>
                  <p className={styles.featureDescription}>
                    Post your trips or request items with no more than a few
                    clicks.
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="scaleUp" delay={0.4}>
                <div className={styles.featureCard}>
                  <div className={styles.featureIcon}>💰</div>
                  <h3 className={styles.featureTitle}>Earn Money</h3>
                  <p className={styles.featureDescription}>
                    Make easy money delivering items while already heading to
                    your destination.
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="scaleUp" delay={0.6}>
                <div className={styles.featureCard}>
                  <div className={styles.featureIcon}>🔒</div>
                  <h3 className={styles.featureTitle}>Safe & Secure</h3>
                  <p className={styles.featureDescription}>
                    Verified student accounts and secure payment system to
                    ensure peace of mind.
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </ScrollAnimation>
        </section>

        {/* How It Works Section */}
        <section className={styles.howItWorks}>
          <ScrollAnimation animation="fadeUp">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>How It Works</h2>
              <p className={styles.sectionDescription}>
                Our platform makes campus delivery simple and efficient. Here's
                how you can get started:
              </p>
            </div>
            <div className={styles.stepsContainer}>
              <ScrollAnimation animation="slideIn" delay={0.6}>
                <div className={styles.stepCard}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>Create Your Account</h3>
                    <p className={styles.stepDescription}>
                      Sign up with your email and create your profile in
                      minutes.
                    </p>
                    <div className={styles.stepIcon}>👤</div>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="slideIn" delay={1.0}>
                <div className={styles.stepCard}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>Post or Request</h3>
                    <p className={styles.stepDescription}>
                      Post your trip if you're heading somewhere, or make a
                      request if you need something from a store.
                    </p>
                    <div className={styles.stepIcon}>📝</div>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="slideIn" delay={1.4}>
                <div className={styles.stepCard}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>Connect & Deliver</h3>
                    <p className={styles.stepDescription}>
                      Connect with others on your campus, arrange the delivery,
                      and complete the transaction.
                    </p>
                    <div className={styles.stepIcon}>🤝</div>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="slideIn" delay={1.8}>
                <div className={styles.stepCard}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>Pay once REDACTED</h3>
                    <p className={styles.stepDescription}>
                      TEXT HERE
                      <br />
                      TEXT HERE
                      <br />
                      TEXT HERE
                      <br />
                    </p>
                    <div className={styles.stepIcon}>💸</div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </ScrollAnimation>
        </section>

        {/* Why Students Love It Section */}
        <section className={styles.temporarys}>
          <ScrollAnimation animation="fadeUp">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Why Students Love It</h2>
              <p className={styles.sectionDescription}>
                Our platform is designed with students in mind, offering
                benefits that make campus life easier
              </p>
            </div>
            <div className={styles.temporarysGrid}>
              <ScrollAnimation animation="scaleUp" delay={0.2}>
                <div className={styles.temporaryCard}>
                  <p className={styles.temporaryText}>
                    "Perfect for busy students who need to save time and money"
                  </p>
                  <p className={styles.temporaryText}>
                    - Designed for your schedule
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="scaleUp" delay={0.4}>
                <div className={styles.temporaryCard}>
                  <p className={styles.temporaryText}>
                    "A simple way to earn extra cash"
                  </p>
                  <p className={styles.temporaryText}>
                    - Earning opportunities
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation animation="scaleUp" delay={0.6}>
                <div className={styles.temporaryCard}>
                  <p className={styles.temporaryText}>
                    "Connect with fellow students of your campus"
                  </p>
                  <p className={styles.temporaryText}>
                    - Community-focused platform
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </ScrollAnimation>
        </section>

        {/* Final CTA Section */}
        <section className={styles.finalCta}>
          <ScrollAnimation animation="fadeUp">
            <div className={styles.sectionHeader}>
              <h2>Ready to Get Started?</h2>
              <p>Register now to make campus life easier and more connected.</p>
            </div>
            <Link
              to="/signup"
              className={`${styles.ctaButton} ${styles.primary}`}
            >
              Sign Up Now
            </Link>
          </ScrollAnimation>
        </section>
      </div>
    </PageTransition>
  );
};

export default Landing;
