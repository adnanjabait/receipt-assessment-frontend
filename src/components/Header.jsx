import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className="base-header-patient">
      <div className="header-right">
        <div className="pharmacy-info">
          <div className="logo">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/b64eebcc27bfab7de6949b3bed5df2ec7dd793de?width=48" alt="" />
          </div>
          <div className="title">
            <div className="pharmacy-name">Docozono薬局</div>
            <div className="branch-name">上野御徒町店</div>
          </div>
        </div>
      </div>
      <div className="header-left">
        <div className="btn-help">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1_111)">
              <mask id="mask0_1_111" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                <path d="M24 0H0V24H24V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0_1_111)">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2C17.5 2 22 6.5 22 12C22 17.5 17.5 22 12 22ZM12 3.5C7.3 3.5 3.5 7.3 3.5 12C3.5 16.7 7.3 20.5 12 20.5C16.7 20.5 20.5 16.7 20.5 12C20.5 7.3 16.7 3.5 12 3.5ZM12 17.5C12.5523 17.5 13 17.0523 13 16.5C13 15.9477 12.5523 15.5 12 15.5C11.4477 15.5 11 15.9477 11 16.5C11 17.0523 11.4477 17.5 12 17.5ZM11.3 14.0001H12.8C12.7 13.0001 13.1 12.0001 13.8 11.3001C15.9 9.60012 15.1 6.30012 12.4 6.00012C10.7 5.70012 9 7.10012 9 8.90012H10.5C10.5 7.30012 13 7.00012 13.5 8.40012C13.6 8.80012 13.7 9.50012 12.9 10.2001C11.8 11.2001 11.2 12.5001 11.3 14.0001Z" fill="#2C81C6"/>
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_111">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="btn-info">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1_114)">
              <mask id="mask0_1_114" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                <path d="M24 0H0V24H24V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0_1_114)">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2C17.5 2 22 6.5 22 12C22 17.5 17.5 22 12 22ZM12 3.5C7.3 3.5 3.5 7.3 3.5 12C3.5 16.7 7.3 20.5 12 20.5C16.7 20.5 20.5 16.7 20.5 12C20.5 7.3 16.7 3.5 12 3.5ZM11 7C11 6.7 11.1 6.5 11.3 6.3C11.5 6.1 11.7 6 12 6C12.3 6 12.5 6.1 12.7 6.3C12.9 6.5 13 6.7 13 7C13 7.3 12.9 7.5 12.7 7.7C12.5 7.9 12.3 8 12 8C11.7 8 11.5 7.9 11.3 7.7C11.1 7.5 11 7.3 11 7ZM11.1992 9.5H12.6992V18H11.1992V9.5Z" fill="#2C81C6"/>
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_114">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="btn-setting">
          <img src="https://api.builder.io/api/v1/image/assets/TEMP/be99abe954659c8981a30e4f7b3c1ef72b39fadb?width=48" alt="setting" />
        </div>
        <div className="btn-notification">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1_120)">
              <mask id="mask0_1_120" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                <path d="M24 0H0V24H24V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0_1_120)">
                <path fillRule="evenodd" clipRule="evenodd" d="M18 9.5C18 12.6 19.9 16.1 19.9 16.1L20 16.3V18H4V16.3L4.1 16.1C4.1 16.1 6 12.6 6 9.5C6 7.7 6.8 6.1 8 5C8.5 4.6 9 4.3 9.6 4C9.65 3.95 9.725 3.925 9.8 3.9C9.875 3.875 9.95 3.85 10 3.8C10.1 2.8 10.9 2 12 2C13.1 2 13.9 2.8 14 3.8C14.05 3.85 14.125 3.875 14.2 3.9C14.275 3.925 14.35 3.95 14.4 4C15 4.2 15.5 4.6 16 5C17.2 6.1 18 7.7 18 9.5ZM7.5 9.5C7.5 12.4 6.1 15.5 5.6 16.5H18.4C17.9 15.5 16.5 12.4 16.5 9.5C16.5 8.8 16.3 8.1 16 7.5C15.6 6.6 14.9 5.9 14 5.5C13.4 5.2 12.7 5 12 5C11.3 5 10.6 5.2 10 5.5C9.1 5.9 8.4 6.6 8 7.5C7.7 8.1 7.5 8.8 7.5 9.5ZM14.5 19.5C14.5 20.9 13.4 22 12 22C10.6 22 9.5 20.9 9.5 19.5H14.5Z" fill="#2C81C6"/>
              </g>
              <rect x="13" y="1" width="10" height="10" rx="5" fill="#E40004"/>
              <rect x="13" y="1" width="10" height="10" rx="5" stroke="white" strokeWidth="2"/>
            </g>
            <defs>
              <clipPath id="clip0_1_120">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="btn-account">
          <div className="photo">
            <div className="text">管</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1_125)">
              <mask id="mask0_1_125" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16">
                <path d="M16 0H0V16H16V0Z" fill="white"/>
              </mask>
              <g mask="url(#mask0_1_125)">
                <path d="M8 11.4L2 5.33333L2.66667 4.66667L8 10L13.3333 4.66667L14 5.33333L8 11.4Z" fill="#2C81C6"/>
              </g>
            </g>
            <defs>
              <clipPath id="clip0_1_125">
                <rect width="16" height="16" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Header;
