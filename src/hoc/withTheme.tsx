
import React from 'react';
import type { WithThemeProps } from '../types';

// HOC функция без forwardRef
export function withTheme<P extends object>(
  WrappedComponent: React.ComponentType<P & WithThemeProps>
) {
  const WithTheme = (props: P & WithThemeProps) => {
    return <WrappedComponent {...props} />;
  };

  const displayName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';
  WithTheme.displayName = `WithTheme(${displayName})`;

  return WithTheme;
}
