import React, { CSSProperties } from 'react';

// Definisi tipe props untuk komponen Spinner
export interface SpinnerProps {
  size?: 'small' | 'medium' | 'large' | number;
  color?: string;
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  color = '#3b82f6',
  text,
  fullScreen = false,
  className = '',
}) => {
  // Penanganan ukuran baik berdasarkan kata kunci maupun angka (pixel)
  const getSizeInPixels = (): string => {
    if (typeof size === 'number') return `${size}px`;
    switch (size) {
      case 'small':
        return '24px';
      case 'large':
        return '60px';
      case 'medium':
      default:
        return '40px';
    }
  };

  const spinnerSize = getSizeInPixels();

  const containerStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    ...(fullScreen && {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      zIndex: 9999,
    }),
  };

  return (
    <div 
      style={containerStyle} 
      className={className}
      role="status" 
      aria-label="Loading"
    >
      <svg
        width={spinnerSize}
        height={spinnerSize}
        viewBox="0 0 50 50"
        style={{ animation: 'spin 1s linear infinite' }}
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="5"
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeDasharray="31.415, 31.415"
          strokeLinecap="round"
        />
      </svg>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {text && (
        <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: 500 }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Spinner;