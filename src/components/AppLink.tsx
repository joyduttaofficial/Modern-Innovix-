import React from 'react';
import { useData } from '../context/DataContext';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

// Real <a href> so search engines can follow internal links, with client-side
// navigation for normal clicks (Ctrl/Cmd-click still opens a new tab).
export const AppLink: React.FC<Props> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useData();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
