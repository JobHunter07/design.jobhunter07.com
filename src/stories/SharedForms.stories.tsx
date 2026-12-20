import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../design/tokens/theme';
const meta = { title: 'Shared Components/Forms' } satisfies Meta;
export default meta;
export const Default: StoryObj = { render: () => (<div style={{fontFamily:'"DM Sans",sans-serif',maxWidth:420}}><label style={{fontWeight:700}}>Email address</label><br/><input placeholder="you@example.com" style={{padding:'12px 14px',borderRadius:10,border:'1.5px solid '+tokens.sage,width:'100%',fontSize:16,margin:'6px 0'}}/><p>Newsletter only, not sign-in. One reassurance line beside the field.</p></div>) };
