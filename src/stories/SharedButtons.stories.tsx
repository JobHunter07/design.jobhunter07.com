import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Buttons' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{fontFamily:'"DM Sans",sans-serif'}}><span style={{display:'inline-block',background:tokens.burntOrange,color:'#fff',borderRadius:999,padding:'12px 22px',fontWeight:700,marginRight:10}}>Start Hunting</span><span style={{display:'inline-block',background:'#fff',color:tokens.deepSage,border:'2px solid '+tokens.sage,borderRadius:999,padding:'10px 20px',fontWeight:700}}>See How It Works</span><p>Primary burnt orange, one per screen. Secondary white/sage outline.</p></div>) };
