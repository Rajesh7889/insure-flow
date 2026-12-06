'use client';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type TButtonVariant = 'primary' | 'secondary' | 'accent' | 'error' | 'ghost' | 'outline';

type TButtonSize = 'xs' | 'sm' | 'md' | 'lg';

type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label?: string;
  children?: ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  variant?: TButtonVariant;
  size?: TButtonSize;
  fullWidth?: boolean;
};

const variantClasses: Record<TButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  error: 'btn-error',
  ghost: 'btn-ghost',
  outline: 'btn-outline',
};

const sizeClasses: Record<TButtonSize, string> = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

export function Button({
  label,
  children,
  isLoading = false,
  loadingText = 'Please wait...',
  leftIcon,
  rightIcon,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: TButtonProps) {
  const isDisabled = disabled || isLoading;

  const classes = [
    'btn',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes + ' bg-theme outline-theme border-theme-hover'}
      disabled={isDisabled}
      {...rest}
    >
      {isLoading ? (
        <>
          <span className="loading loading-spinner" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {leftIcon && <span>{leftIcon}</span>}

          {children ?? label}

          {rightIcon && <span>{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
