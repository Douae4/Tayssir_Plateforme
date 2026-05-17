import React from 'react';
import { C } from '../constants/theme';
import { NOTIFICATIONS } from '../constants/mockData';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';

export const NotificationsView = () => (
  <Card>
    <SectionHeader title="Centre de notifications"/>
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
      {NOTIFICATIONS.map((n,i) => (
        <div key={n.id} style={{ display:"flex", gap:14, padding:"14px 0", borderBottom: i<NOTIFICATIONS.length-1 ? `1px solid ${C.grey50}` : "none", background: n.read ? "transparent" : C.blueLight, borderRadius:8, paddingLeft: n.read ? 0 : 10 }}>
          <span style={{ fontSize:22, flexShrink:0 }}>{n.icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight: n.read ? 400 : 700, color: n.read ? C.grey700 : C.navy }}>{n.text}</div>
            <div style={{ fontSize:11, color:C.grey300, marginTop:3 }}>{n.time}</div>
          </div>
          {!n.read && <div style={{ width:8, height:8, borderRadius:"50%", background:C.blueBright, flexShrink:0, marginTop:6 }}/>}
        </div>
      ))}
    </div>
  </Card>
);
