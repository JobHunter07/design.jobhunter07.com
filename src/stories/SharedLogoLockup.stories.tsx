import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Logo Lockup' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{background:tokens.deepSage,color:tokens.cream,borderRadius:14,padding:20,fontFamily:'Georgia,serif'}}><span style={{display:'inline-grid',placeItems:'center',width:44,height:44,background:'#0F2418',borderRadius:10,marginRight:12,verticalAlign:'middle'}}><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={tokens.gold} strokeWidth="1.6"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" fill={tokens.burntOrange}/></svg></span><span style={{fontSize:26,fontWeight:700}}>JobHunter07</span><div style={{color:tokens.gold,letterSpacing:3,fontSize:11,marginTop:6}}>ONE-AND-DONE MATCHING</div></div>) };
