
import React from 'react';
import type { WithThemeProps } from '../types';

interface ThemedButtonProps extends WithThemeProps {
  children?: React.ReactNode;
  onClick?: () => void;
}

export const ThemedButton: React.FC<ThemedButtonProps> = ({
  theme,
  children,
  onClick,
}) => {
  const isDark = theme === 'dark';

  const buttonStyles: React.CSSProperties = {
    backgroundColor: isDark ? '#2c2c2c' : '#f0f0f0',
    color: isDark ? '#fff' : '#000',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'all 0.2s ease',
  };

  return (
    <button style={buttonStyles} onClick={onClick}>
      {children || 'Кнопка с темой'}
    </button>
  );
};
