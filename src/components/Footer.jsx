import React from 'react';
import './Footer.css';

const Footer = ({ onAddPatient }) => {
  return (
    <div className="footer">
      <div className="btn-add" onClick={onAddPatient}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_430)">
            <mask id="mask0_1_430" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <path d="M24 0H0V24H24V0Z" fill="white"/>
            </mask>
            <g mask="url(#mask0_1_430)">
              <path d="M21 11.2H12.7V3H11.2V11.2H3V12.7H11.2V21H12.7V12.7H21V11.2Z" fill="white"/>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_1_430">
              <rect width="24" height="24" fill="white"/>
            </clipPath>
          </defs>
        </svg>
        <div className="horizontal">
          <div className="text">新規患者追加</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
