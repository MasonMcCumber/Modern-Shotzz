import React from 'react'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'

const Logo = (props) => {
  return (
    <>
      <div data-tq-el="i17q94" className="logo-container1">
        {props.isOnDarkBackground === false && (
          <div
            data-tq-el="1i61kb"
            className="logo-thq-company-logo-light-elm company-logo-light"
          >
            <svg
              viewBox="0 0 40 40"
              aria-hidden="true"
              className="company-logo-mark"
            >
              <path
                d="M12 10V30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <path
                d="M12 20C12 20 28 16 28 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <path
                d="M12 20C12 20 28 24 28 30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <circle cx="28" cy="10" r="2" fill="currentColor"></circle>
              <circle cx="28" cy="30" r="2" fill="currentColor"></circle>
            </svg>
            <span className="company-logo-name">Jorge Vazquez</span>
          </div>
        )}
        {props.isOnDarkBackground === true && (
          <div
            data-tq-el="1ooj75"
            className="logo-thq-company-logo-dark-elm company-logo-dark"
          >
            <svg
              viewBox="0 0 40 40"
              aria-hidden="true"
              className="company-logo-mark"
            >
              <path
                d="M12 10V30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <path
                d="M12 20C12 20 28 16 28 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <path
                d="M12 20C12 20 28 24 28 30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              ></path>
              <circle cx="28" cy="10" r="2" fill="currentColor"></circle>
              <circle cx="28" cy="30" r="2" fill="currentColor"></circle>
            </svg>
            <span className="company-logo-name">Jorge Vazquez</span>
          </div>
        )}
        <div className="logo-container2">
          <div className="logo-container3">
            <Script
              html={`<style>
[data-tq-logo-variant] {
  flex-shrink: 0;
}
[data-tq-logo-variant], [data-tq-logo-variant] * {
  white-space: nowrap;
}
</style>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .logo-container1 {
            display: contents;
          }
          .logo-thq-company-logo-light-elm {
            flex-shrink: 0;
            white-space: nowrap;
          }
          .logo-thq-company-logo-dark-elm {
            flex-shrink: 0;
            white-space: nowrap;
          }
          .logo-container2 {
            display: none;
          }
          .logo-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

Logo.defaultProps = {
  isOnDarkBackground: false,
}

Logo.propTypes = {
  isOnDarkBackground: PropTypes.bool,
}

export default Logo
