import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Header And Nav' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{background:tokens.deepSage,color:tokens.cream,borderRadius:12,padding:'14px 18px',display:'flex',justifyContent:'space-between',alignItems:'center',fontFamily:'"DM Sans",sans-serif'}}><b style={{fontFamily:'Georgia,serif'}}>JobHunter07</b><span>Latest&nbsp;&nbsp;For Seekers&nbsp;&nbsp;Talent Hunters&nbsp;&nbsp;The Book</span><span style={{background:tokens.burntOrange,color:'#fff',borderRadius:999,padding:'9px 16px',fontWeight:700}}>Start Hunting</span></div>) };
