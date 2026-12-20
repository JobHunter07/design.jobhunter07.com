import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Pills And Badges' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{fontFamily:'"DM Sans",sans-serif'}}><span style={{background:tokens.burntOrange,color:'#fff',borderRadius:999,padding:'4px 12px',fontSize:12,fontWeight:700,letterSpacing:1}}>SEEKERS FREE FOREVER</span>{' '}<span style={{background:tokens.sageTint,color:tokens.deepSage,borderRadius:999,padding:'4px 12px',fontSize:12,fontWeight:700}}>REMOTE</span>{' '}<span style={{background:tokens.cream,color:tokens.clay,borderRadius:999,padding:'4px 12px',fontSize:12,fontWeight:700}}>FIT 86</span></div>) };
