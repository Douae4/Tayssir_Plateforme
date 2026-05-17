import React from 'react';
import { C } from '../../constants/theme';

export const Badge = ({ children, color="blue" }) => {
  const styles = {
    blue: { bg: C.blueLight, text: C.blueBright },
    green: { bg: C.greenLight, text: C.green },
    gold: { bg: C.goldLight, text: C.goldDark },
    red: { bg: C.redLight, text: C.red },
    grey: { bg: C.grey50, text: C.grey500 },
    amber: { bg: C.amberLight, text: C.amber },
    navy: { bg: C.navy, text: C.white },
  };
  const s = styles[color] || styles.blue;
  return (
    <span style={{ background: s.bg, color: s.text, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>
      {children}
    </span>
  );
};
