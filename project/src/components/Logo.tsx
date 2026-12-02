import React from 'react';

interface LogoProps {
  /** Dipertahankan agar pemanggilan lama tetap berfungsi; logo sudah tampil baik di latar terang maupun gelap. */
  inverted?: boolean;
  className?: string;
}

export function Logo({ className = 'h-12 sm:h-14' }: LogoProps) {
  return (
    <img
      src="/orocha-logo.png"
      alt="OroCha"
      width={400}
      height={269}
      className={`w-auto select-none ${className}`}
      draggable={false} />);


}
