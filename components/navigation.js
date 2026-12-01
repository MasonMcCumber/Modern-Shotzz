import React, { useState } from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'

import Logo from './logo'

const Navigation = (props) => {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <div data-tq-el="009jdh" role="banner" className="navigation-container1">
        <nav
          data-tq-el="1qzd1e"
          className="navigation-thq-navigation-section-elm navigation-section"
        >
          <div data-tq-el="30a95r" className="navigation-bar">
            <div className="navigation-brand-area">
              <Link href="/">
                <a>
                  <div
                    aria-label="Jorge Vazquez Home"
                    className="navigation-logo-link"
                  >
                    <Logo isOnDarkBackground></Logo>
                  </div>
                </a>
              </Link>
            </div>
            <div className="navigation-controls">
              <div className="navigation-desktop-actions">
                <button
                  type="button"
                  data-tq-el="cnyjx2"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="navigation-menu-pill"
                >
                  <span className="navigation-pill-label">Menu</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="navigation-pill-icon"
                  >
                    <path d="M4 5h16M4 12h16M4 19h16"></path>
                  </svg>
                </button>
                <div className="navigation-utility-group">
                  <div
                    data-planned-page="Work"
                    title="Work Gallery"
                    className="navigation-utility-item-dummy"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      >
                        <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"></path>
                        <circle cx="12" cy="13" r="3"></circle>
                      </g>
                    </svg>
                  </div>
                  <div
                    data-planned-page="Contact"
                    title="Get in Touch"
                    className="navigation-utility-item-dummy"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      >
                        <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label="Toggle Menu"
                data-tq-el="0xzs8m"
                onClick={() => setMenuOpen(!menuOpen)}
                className="navigation-hamburger"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 5h16M4 12h16M4 19h16"></path>
                </svg>
              </button>
            </div>
          </div>
          {menuOpen === true && (
            <div data-tq-el="1swwh0" className="navigation-mobile-overlay">
              <div className="navigation-overlay-header">
                <Link href="/">
                  <a data-thq-link-wrapper="true" className="navigation-link2">
                    <div aria-label="Home" className="navigation-logo-link">
                      <Logo isOnDarkBackground></Logo>
                    </div>
                  </a>
                </Link>
                <button
                  type="button"
                  aria-label="Close Menu"
                  data-tq-el="m7cke7"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="navigation-close-btn"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              <div className="navigation-overlay-content">
                <div className="navigation-overlay-nav">
                  <Link href="/">
                    <a
                      data-thq-link-box="true"
                      className="navigation-overlay-link"
                    >
                      <span>Home</span>
                    </a>
                  </Link>
                  <Link href="/dj">
                    <a
                      data-thq-link-box="true"
                      className="navigation-overlay-link"
                    >
                      <span>DJ Performances</span>
                    </a>
                  </Link>
                  <Link href="/festivals">
                    <a
                      data-thq-link-box="true"
                      className="navigation-overlay-link"
                    >
                      <span>Festivals</span>
                    </a>
                  </Link>
                  <Link href="/living-the-moment">
                    <a
                      data-thq-link-box="true"
                      className="navigation-overlay-link"
                    >
                      <span>Living the Moment</span>
                    </a>
                  </Link>
                  <span
                    data-planned-page="Port/Solo"
                    className="navigation-overlay-link-dummy"
                  >
                    Port/Solo
                  </span>
                  <span
                    data-planned-page="Work"
                    className="navigation-overlay-link-dummy"
                  >
                    Work Portfolio
                  </span>
                  <span
                    data-planned-page="Contact"
                    className="navigation-overlay-link-dummy"
                  >
                    Contact Jorge
                  </span>
                </div>
                <div className="navigation-overlay-footer">
                  <p className="navigation-overlay-motto">
                    I freeze moments for a world driven by sound, emotion, and
                    energy.
                  </p>
                </div>
              </div>
            </div>
          )}
        </nav>
        <div className="navigation-container2">
          <div className="navigation-container3">
            <Script
              html={`<style>
@supports not (backdrop-filter: blur(1px)) {
.navigation-bar {
  background: var(--color-surface);
}
}
</style>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-thq-navigation-section-elm {
            width: 100%;
            box-sizing: border-box;
          }
          .navigation-link2 {
            display: contents;
          }
          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Navigation
