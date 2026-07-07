import React from 'react';
import { Apple, Carrot, Wheat, Nut, Milk } from 'lucide-react';

// The Gramora brand mark — sack/leaf silhouette. Kept exactly as designed.
export const BrandMark = React.memo(function BrandMark({ className = 'brand-mark', light = false }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 3C13 8 8 15 8 22c0 7 5.5 13 12 13s12-6 12-13c0-7-5-14-12-19Z"
        fill={light ? '#F6EFDD' : '#1A3C2E'}
      />
      <path
        d="M20 9c-4 4-7 8.5-7 13 0 4.5 3.3 8 7 8s7-3.5 7-8c0-4.5-3-9-7-13Z"
        fill="#E8A020"
      />
    </svg>
  );
});

export const MenuIcon = React.memo(function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
});

export const MailIcon = React.memo(function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8l9 6 9-6M3 8v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8M3 8l9-5 9 5" />
    </svg>
  );
});

export const PhoneIcon = React.memo(function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
});

export const PinIcon = React.memo(function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
});

export const ClockIcon = React.memo(function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
});

export const PhoneDeviceIcon = React.memo(function PhoneDeviceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="10" y1="19" x2="14" y2="19" />
    </svg>
  );
});

export const InboxIcon = React.memo(function InboxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8l9 6 9-6M3 8v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8M3 8l9-5 9 5" />
    </svg>
  );
});

export const FruitIcon = React.memo(function FruitIcon({ className = 'crate-icon' }) {
  return <Apple className={className} strokeWidth={1.5} />;
});

export const VegetableIcon = React.memo(function VegetableIcon({ className = 'crate-icon' }) {
  return <Carrot className={className} strokeWidth={1.5} />;
});

export const GrainIcon = React.memo(function GrainIcon({ className = 'crate-icon' }) {
  return <Wheat className={className} strokeWidth={1.5} />;
});

export const DryFruitIcon = React.memo(function DryFruitIcon({ className = 'crate-icon' }) {
  return <Nut className={className} strokeWidth={1.5} />;
});

export const DairyIcon = React.memo(function DairyIcon({ className = 'crate-icon' }) {
  return <Milk className={className} strokeWidth={1.5} />;
});

export const SourceIcon = React.memo(function SourceIcon() {
  return (
    <svg className="trust-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6c-8 5-13 12-13 19a13 13 0 0 0 26 0c0-7-5-14-13-19Z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
});

export const ScaleIcon = React.memo(function ScaleIcon() {
  return (
    <svg className="trust-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6v6M8 12h24M14 12l-6 12a6 6 0 0 0 12 0Zm12 0l-6 12a6 6 0 0 0 12 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="20" y1="30" x2="20" y2="34" stroke="currentColor" strokeWidth="2" />
      <line x1="14" y1="34" x2="26" y2="34" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
});

export const HouseIcon = React.memo(function HouseIcon() {
  return (
    <svg className="trust-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6 6 16v18h28V16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 34v-10h8v10" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
});

export const TagIcon = React.memo(function TagIcon() {
  return (
    <svg className="trust-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 20h24M8 20l6-10h12l6 10M8 20l6 10h12l6-10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
});