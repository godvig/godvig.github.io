import React from 'react';
import MenuItems from './MenuItems.jsx';

export default function SideDrawer({ show, onNavigate }) {
  return (
    <nav className={show ? 'side-drawer open' : 'side-drawer'} aria-hidden={!show}>
      <MenuItems onNavigate={onNavigate} tab={show ? 0 : -1} />
    </nav>
  );
}
