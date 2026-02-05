import React from 'react';

export default function BrandLogo() {
  return (
    <div className="flex items-center justify-center">
      {/* SVG는 코드로 그린 그림이라 배경이 무조건 투명합니다. 
        체크무늬가 절대 나오지 않습니다.
      */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* 넓은 직사각형 집 모양 */}
        <path
          d="M2 11L12 6L22 11V20C22 20.5304 21.7893 21.0391 21.4142 21.4142C21.0391 21.7893 20.5304 22 20 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0391 2 20.5304 2 20V11Z"
          fill="#FFD02E"
        />
        {/* 흰색 스마일 */}
        <path
          d="M7 15C7 15 9.5 17.5 12 17.5C14.5 17.5 17 15 17 15"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}