import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Cards' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{background:'#fff',border:'1px solid '+tokens.border,borderTop:'4px solid '+tokens.burntOrange,borderRadius:14,padding:18,maxWidth:420,fontFamily:'"DM Sans",sans-serif',color:tokens.ink}}><b>Senior .NET Developer</b><p>$72-$78/hr · Remote · Fit Score 86</p><p>Skills needed: C#, ASP.NET Core, Azure</p></div>) };
