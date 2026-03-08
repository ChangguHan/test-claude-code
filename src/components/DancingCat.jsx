import React, { useState } from 'react'
import '../styles/animations.css'

const DancingCat = () => {
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const startDancing = () => {
    setIsAnimating(true)
  }

  const stopDancing = () => {
    setIsAnimating(false)
  }

  return (
    <div className="cat-dancing-wrapper">
      <div className={`cat-container ${isAnimating ? 'dancing' : ''}`}>
        <svg
          className={`cat-svg ${isAnimating ? 'dancing' : ''}`}
          viewBox="0 0 200 240"
          width="280"
          height="336"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          {/* 몸통 */}
          <ellipse cx="100" cy="120" rx="50" ry="60" fill="#FF9E64" />

          {/* 목 */}
          <rect x="85" y="80" width="30" height="25" fill="#FF9E64" rx="10" />

          {/* 머리 */}
          <g className={`cat-head ${isAnimating ? 'dancing' : ''}`}>
            <circle cx="100" cy="50" r="35" fill="#FF9E64" />

            {/* 왼쪽 귀 */}
            <polygon points="75,20 65,0 80,15" fill="#FF9E64" />
            <polygon points="73,18 68,5 78,14" fill="#FFB88C" />

            {/* 오른쪽 귀 */}
            <polygon points="125,20 135,0 120,15" fill="#FF9E64" />
            <polygon points="127,18 132,5 122,14" fill="#FFB88C" />

            {/* 왼쪽 눈 */}
            <circle cx="85" cy="45" r="6" fill="#000" />
            <circle cx="87" cy="43" r="2" fill="#fff" />

            {/* 오른쪽 눈 */}
            <circle cx="115" cy="45" r="6" fill="#000" />
            <circle cx="117" cy="43" r="2" fill="#fff" />

            {/* 코 */}
            <polygon points="100,55 97,62 103,62" fill="#FFB88C" />

            {/* 입 */}
            <path
              d="M 100 62 Q 95 68 90 66"
              stroke="#000"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 100 62 Q 105 68 110 66"
              stroke="#000"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            {/* 왼쪽 수염 */}
            <line x1="70" y1="52" x2="50" y2="48" stroke="#000" strokeWidth="1.5" />
            <line x1="70" y1="58" x2="50" y2="60" stroke="#000" strokeWidth="1.5" />

            {/* 오른쪽 수염 */}
            <line x1="130" y1="52" x2="150" y2="48" stroke="#000" strokeWidth="1.5" />
            <line x1="130" y1="58" x2="150" y2="60" stroke="#000" strokeWidth="1.5" />
          </g>

          {/* 왼쪽 팔 */}
          <g className={isAnimating ? 'dancing' : ''}>
            <rect x="45" y="100" width="20" height="50" fill="#FF9E64" rx="10" />
            <circle cx="55" cy="155" r="12" fill="#FFB88C" />
          </g>

          {/* 오른쪽 팔 */}
          <g className={isAnimating ? 'dancing' : ''}>
            <rect x="135" y="100" width="20" height="50" fill="#FF9E64" rx="10" />
            <circle cx="145" cy="155" r="12" fill="#FFB88C" />
          </g>

          {/* 왼쪽 다리 */}
          <g className={isAnimating ? 'dancing' : ''}>
            <rect x="65" y="170" width="18" height="50" fill="#FF9E64" rx="9" />
            <circle cx="74" cy="225" r="10" fill="#FFB88C" />
          </g>

          {/* 오른쪽 다리 */}
          <g className={isAnimating ? 'dancing' : ''}>
            <rect x="117" y="170" width="18" height="50" fill="#FF9E64" rx="9" />
            <circle cx="126" cy="225" r="10" fill="#FFB88C" />
          </g>

          {/* 꼬리 */}
          <path
            d="M 50 140 Q 30 120 20 100"
            stroke="#FF9E64"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
            className={isAnimating ? 'dancing' : ''}
          />
        </svg>
      </div>

      <div className="controls">
        <button className="btn btn-play" onClick={startDancing} disabled={isAnimating}>
          시작
        </button>
        <button className="btn btn-stop" onClick={stopDancing} disabled={!isAnimating}>
          정지
        </button>
      </div>

      <div className="status-text">
        {isAnimating ? '🎵 춤을 추고 있습니다! 🎵' : '클릭하여 춤을 시작해보세요!'}
      </div>
    </div>
  )
}

export default DancingCat