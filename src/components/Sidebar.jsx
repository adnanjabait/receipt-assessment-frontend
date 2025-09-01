import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="navi-close">
      <div className="btn-menu-close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_129)">
            <mask id="mask0_1_129" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <path d="M24 0H0V24H24V0Z" fill="white"/>
            </mask>
            <g mask="url(#mask0_1_129)">
              <path fillRule="evenodd" clipRule="evenodd" d="M21 5.5H3V7H21V5.5ZM21 11.2998H3V12.7998H21V11.2998ZM3 17H21V18.5H3V17Z" fill="white"/>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_1_129">
              <rect width="24" height="24" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      </div>
      <div className="btn-front-close-current">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_131)">
            <path d="M17 11.7002C18.1188 11.7002 19.0193 11.9459 19.7295 12.3799C20.4407 12.8145 20.9106 13.4071 21.2158 14.0176C21.8095 15.2053 21.7998 16.5073 21.7998 17V18.2002H24V19.7998H10.2998V22.7998H8.70021V17C8.70021 16.4927 8.69029 15.5446 8.28419 14.7324C8.08946 14.3431 7.80908 13.9979 7.39552 13.7451C6.98078 13.4917 6.38113 13.2998 5.50001 13.2998C4.61889 13.2998 4.01924 13.4917 3.6045 13.7451C3.19094 13.9979 2.91055 14.3431 2.71583 14.7324C2.30973 15.5446 2.29981 16.4927 2.29981 17V22.7998H0.700205V17C0.700205 16.5073 0.690492 15.2053 1.28419 14.0176C1.58944 13.4071 2.05929 12.8145 2.77052 12.3799C3.48076 11.9459 4.3812 11.7002 5.50001 11.7002C6.61882 11.7002 7.51926 11.9459 8.2295 12.3799C8.94073 12.8145 9.41058 13.4071 9.71583 14.0176C10.3095 15.2053 10.2998 16.5073 10.2998 17V18.2002H12.2002V17C12.2002 16.5073 12.1905 15.2053 12.7842 14.0176C13.0894 13.4071 13.5593 12.8145 14.2705 12.3799C14.9807 11.9459 15.8812 11.7002 17 11.7002ZM17 13.2998C16.1189 13.2998 15.5192 13.4917 15.1045 13.7451C14.6909 13.9979 14.4105 14.3431 14.2158 14.7324C13.8097 15.5446 13.7998 16.4927 13.7998 17V18.2002H20.2002V17C20.2002 16.4927 20.1903 15.5446 19.7842 14.7324C19.5895 14.3431 19.3091 13.9979 18.8955 13.7451C18.4808 13.4917 17.8811 13.2998 17 13.2998ZM5.50001 1C8.00001 1 10 3 10 5.5C10 8 8.00001 10 5.50001 10C3.00001 9.99999 1.00001 8 1.00001 5.5C1.00001 3 3.00001 1.00001 5.50001 1ZM17 1C19.5 1 21.5 3 21.5 5.5C21.5 8 19.5 10 17 10C14.5 9.99999 12.5 8 12.5 5.5C12.5 3 14.5 1.00001 17 1ZM5.50001 2.5C3.80001 2.5 2.50001 3.8 2.50001 5.5C2.50001 7.2 3.80001 8.5 5.50001 8.5C7.20001 8.5 8.50001 7.2 8.50001 5.5C8.50001 3.8 7.20001 2.5 5.50001 2.5ZM17 2.5C15.3 2.5 14 3.8 14 5.5C14 7.2 15.3 8.5 17 8.5C18.7 8.5 20 7.2 20 5.5C20 3.8 18.7 2.5 17 2.5Z" fill="#2C81C6"/>
          </g>
          <defs>
            <clipPath id="clip0_1_131">
              <rect width="24" height="24" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      </div>
      <div className="btn-shukei">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_133)">
            <mask id="mask0_1_133" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <path d="M24 0H0V24H24V0Z" fill="white"/>
            </mask>
            <g mask="url(#mask0_1_133)">
              <path fillRule="evenodd" clipRule="evenodd" d="M16.7 2H4V22H20V5.2L16.7 2ZM5.5 20.5V3.5H16V6H18.5V20.5H5.5ZM16.5 7.5H7.5V9H16.5V7.5ZM7.5 10.5H16.5V12H7.5V10.5ZM12 13.5H7.5V15H12V13.5ZM17 17C17 18.1046 16.1046 19 15 19C13.8954 19 13 18.1046 13 17C13 15.8954 13.8954 15 15 15C16.1046 15 17 15.8954 17 17Z" fill="white"/>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_1_133">
              <rect width="24" height="24" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      </div>
      <div className="btn-receipt">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_135)">
            <mask id="mask0_1_135" style={{maskType: 'luminance'}} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <path d="M24 0H0V24H24V0Z" fill="white"/>
            </mask>
            <g mask="url(#mask0_1_135)">
              <path fillRule="evenodd" clipRule="evenodd" d="M14.5 4.6L11.8 2H1.5V18H5.5V16.5H3V3.5H10.5V6H13.7H14.5V4.6ZM9.1 6.5H4.5V8H9.1V6.5ZM4.5 9.5H7V11H4.5V9.5ZM16.4 11.5L14.8 14.4L13.1 11.5H12L13.7 14.5H12.3V15.5H14.2V16.5H12.3V17.5H14.2V19H15.2V17.5H17.3V16.5H15.2V15.5H17.3V14.5H15.8L17.5 11.5H16.4ZM20.6992 15C20.6992 11.7 17.9992 9 14.6992 9C11.3992 9 8.69922 11.7 8.69922 15C8.69922 18.3 11.3992 21 14.6992 21C17.9992 21 20.6992 18.3 20.6992 15ZM7.19922 15C7.19922 10.9 10.5992 7.5 14.6992 7.5C18.8992 7.5 22.1992 10.9 22.1992 15C22.1992 19.1 18.7992 22.5 14.6992 22.5C10.5992 22.5 7.19922 19.1 7.19922 15Z" fill="white"/>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_1_135">
              <rect width="24" height="24" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default Sidebar;
