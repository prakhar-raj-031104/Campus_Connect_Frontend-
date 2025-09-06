import { React, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import styles from "../styles/TopBar.module.css";
import { document } from "postcss";
const TopBar = () => {
  const location = useLocation();
  const isLanding = location.pathname === "/";
  const isActive = (path) => {
    return location.pathname === path ? styles.active : "";
  };
  const [showSideBar, setShowSideBar] = useState(false);

  return (
    <>
      <nav className={styles.topbar}>
        <ul className={styles.navList}>
          <li>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoCircle}></div>
              <span className={styles.logoText}>CampusConnect</span>
            </Link>
          </li>
          <li>
            <DarkModeToggle />
          </li>
          {!isLanding && (
            <>
              <li
                className={` ${styles.TopBarNavigationElements} ${styles.sideBarEl}`}
              >
                <Link
                  to="/home"
                  className={`${styles.navLink} ${isActive("/home")}`}
                >
                  Home
                </Link>
              </li>
              <li
                className={` ${styles.TopBarNavigationElements} ${styles.sideBarEl}`}
              >
                <Link
                  to="/profile"
                  className={`${styles.navLink} ${isActive("/profile")}`}
                >
                  Profile
                </Link>
              </li>
              <li
                className={` ${styles.TopBarNavigationElements} ${styles.sideBarEl}`}
              >
                <Link
                  to="/posttrip"
                  className={`${styles.navLink} ${isActive("/posttrip")}`}
                >
                  Post Trip
                </Link>
              </li>
              <li
                className={` ${styles.TopBarNavigationElements} ${styles.sideBarEl}`}
              >
                <Link
                  to="/postrequest"
                  className={`${styles.navLink} ${isActive("/postrequest")}`}
                >
                  Post Request
                </Link>
              </li>
            </>
          )}
          <li
            className={`${styles.TopBarNavigationElements} ${styles.sideBarEl} ${styles.logInCheck}`}
          >
            <Link
              to="/login"
              className={`${styles.navLink} ${isActive("/login")}`}
            >
              Login
            </Link>
          </li>
          <li
            className={`${styles.TopBarNavigationElements} ${styles.sideBarEl} ${styles.logInCheck}`}
          >
            <Link
              to="/signup"
              className={`${styles.navLink} ${isActive("/signup")}`}
            >
              Sign Up
            </Link>
          </li>
          <li
            className={` ${styles.ExButt} ${styles.TopBarNavigationElements} ${styles.navLink}`}
            onClick={() => setShowSideBar(true)}
          >
            ≡
          </li>
        </ul>
      </nav>

      {/*Side Bar*/}

      <nav
        className={`${styles.sideBar} ${showSideBar ? styles.sideBarOpen : ""}`}
      >
        <ul className={styles.navList}>
          <li
            className={`${styles.sideBarNavigationElements} ${styles.navLink} ${styles.ExButt}`}
            onClick={() => setShowSideBar(false)}
          >
            &rarr;
          </li>
          {!isLanding && (
            <>
              <li
                className={`${styles.sideBarNavigationElements}`}
                onClick={() => {
                  setShowSideBar(false);
                }}
              >
                <Link
                  to="/home"
                  className={`${styles.navLink} ${isActive("/home")}`}
                >
                  Home
                </Link>
              </li>
              <li
                className={`${styles.sideBarNavigationElements}`}
                onClick={() => {
                  setShowSideBar(false);
                }}
              >
                <Link
                  to="/profile"
                  className={`${styles.navLink} ${isActive("/profile")}`}
                >
                  Profile
                </Link>
              </li>
              <li
                className={` ${styles.sideBarNavigationElements} `}
                onClick={() => {
                  setShowSideBar(false);
                }}
              >
                <Link
                  to="/posttrip"
                  className={`${styles.navLink} ${isActive("/posttrip")}`}
                >
                  Post Trip
                </Link>
              </li>
              <li
                className={` ${styles.sideBarNavigationElements} `}
                onClick={() => {
                  setShowSideBar(false);
                }}
              >
                <Link
                  to="/postrequest"
                  className={`${styles.navLink} ${isActive("/postrequest")}`}
                >
                  Post Request
                </Link>
              </li>
            </>
          )}
          <li
            className={`${styles.sideBarNavigationElements} ${styles.logInCheck}`}
          >
            <Link
              to="/login"
              className={`${styles.navLink} ${isActive("/login")}`}
              onClick={() => {
                setShowSideBar(false);
              }}
            >
              Login
            </Link>
          </li>
          <li
            className={`${styles.sideBarNavigationElements} ${styles.logInCheck}`}
            onClick={() => {
              setShowSideBar(false);
            }}
          >
            <Link
              to="/signup"
              className={`${styles.navLink} ${isActive("/signup")}`}
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default TopBar;
