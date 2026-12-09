import React from 'react';
import {
  Briefcase, Compass, Code, Sparkles, Route, ShieldCheck, Activity, Brain, HeartPulse,
  Trophy, Handshake, Mic, Target, Users, Wallet, UserPlus, CalendarDays, Award, Cloud,
  Sigma, LineChart, GraduationCap, BarChart3, Wrench, Landmark
} from 'lucide-react';

const icons = {
  Briefcase, Compass, Code, Sparkles, Route, ShieldCheck, Activity, Brain, HeartPulse,
  Trophy, Handshake, Mic, Target, Users, Wallet, UserPlus, CalendarDays, Award, Cloud,
  Sigma, LineChart, GraduationCap, BarChart3, Wrench, Landmark
};

export const Icon = ({ name, ...props }) => {
  const Component = icons[name] || Sparkles;
  return <Component aria-hidden="true" {...props} />;
};

// Makes a clickable div behave like a button for keyboard users too.
export const pressable = (onActivate) => ({
  role: 'button',
  tabIndex: 0,
  onClick: onActivate,
  onKeyDown: (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onActivate(e);
    }
  }
});

export default Icon;
