#!/usr/bin/env python3
"""Code-generated OG/Twitter cards 1200x630, six-systems tokens.
Sage #446B54, burnt-orange #C75109, dark #1E3329, page #F5F7F6.
Spacing scale 4/8/12/16/24/32/48/64/80. DM Serif Display + DM Sans."""
import math, os
from PIL import Image, ImageDraw, ImageFont

W,H=1200,630
SAGE=(0x44,0x6B,0x54); DARK=(0x1E,0x33,0x29); DEEP=(0x14,0x24,0x1C)
ORANGE=(0xC7,0x51,0x09); PEACH=(0xF5,0x9E,0x6C); CREAM=(0xF5,0xF7,0xF6)
PALE=(0xDCE,0xE8,0xDE) if False else (0xDC,0xE8,0xDE); GOLD=(0xE8,0xA3,0x3D)
FD=os.path.join(os.path.dirname(__file__),'fonts')
def font(name,size): return ImageFont.truetype(os.path.join(FD,name),size)
SERIF=lambda s: font('DMSerifDisplay400.ttf',s)
SANS=lambda s,w=400: font(f'DMSans{w}.ttf',s)

SITES=[
 dict(key='root',sub='JOBHUNTER07.COM',kicker='ONE-AND-DONE MATCHING',
   head=['Either Side Hunts.','Neither Is Prey.'],accent=1,
   body='Pay up front. Five hard gates. A 48-hour reply clock.',
   proof=['5 Hard Gates','0–100 Fit Score','48-Hour Reply Clock','$0 For Seekers'],
   cta='Start Hunting →',motif='compass'),
 dict(key='hunt',sub='HUNT.JOBHUNTER07.COM',kicker='FOR SEEKERS — FREE FOREVER',
   head=['Jobs With Pay,','Skills & Process','Up Front'],accent=2,
   body='No resume black hole. No mystery pay. No ghosting.',
   proof=['5 Hard Gates','0–100 Fit Score','48-Hour Reply Clock','$0 For Seekers'],
   cta='Start Hunting →',motif='gates'),
 dict(key='bounty',sub='BOUNTY.JOBHUNTER07.COM',kicker='FOR TALENT HUNTERS',
   head=['Hire Without','Resume Spam.'],accent=1,
   body='Post pay, skills, and the whole interview process up front.',
   proof=['Gated Matches','Whole Process Up Front','48-Hour Reply Clock','Founding $50'],
   cta='Set The Bounty →',motif='target'),
 dict(key='blog',sub='BLOG.JOBHUNTER07.COM',kicker='THE EMPLOYMENT BLOG',
   head=['Hiring Is Broken.','We Write The Fix.'],accent=1,
   body='One-and-done matching, honest pay, and the end of ghosting.',
   proof=['Honest Pay','No Ghosting','Building In Public','New Posts Daily'],
   cta='Read The Blog →',motif='book'),
 dict(key='themes',sub='THEMES.JOBHUNTER07.COM',kicker='MAKE IT YOURS',
   head=['Your Hunt,','Your Theme.'],accent=1,
   body='Pick a preset or build your own. It follows you across every site.',
   proof=['Preset Gallery','Theme Maker','Per-Site Override','AA Guardrail'],
   cta='Design Your Theme →',motif='palette'),
 dict(key='support',sub='SUPPORT.JOBHUNTER07.COM',kicker='WE ANSWER',
   head=['Real Support,','48-Hour Clock.'],accent=1,
   body='Every ticket tracked in the open. No black hole here either.',
   proof=['48-Hour Reply Clock','Tracked In The Open','Everyone Welcome','Open Tracking'],
   cta='Get Support →',motif='shield'),
 dict(key='admin',sub='ADMIN.JOBHUNTER07.COM',kicker='BRIAN ONLY',
   head=['Mission','Control.'],accent=1,
   body='Members, themes, tickets, and the numbers that cannot lie.',
   proof=['Google Sign-In Only','Themes & A/B','Support Queue','Honest Numbers'],
   cta='Admin Sign-In →',motif='gauge'),
 dict(key='design',sub='DESIGN.JOBHUNTER07.COM',kicker='DESIGN SYSTEM',
   head=['One System,','Every Site.'],accent=1,
   body='Tokens, components, and the rules that keep JobHunter07 consistent.',
   proof=['Apple HIG Primary','One Spacing Scale','48px Touch Targets','Storybook'],
   cta='Browse Storybook →',motif='grid'),
]

def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def bg():
    im=Image.new('RGB',(W,H),DEEP); d=ImageDraw.Draw(im,'RGBA')
    for y in range(H):
        t=y/H; d.line([(0,y),(W,y)],fill=lerp((0x24,0x40,0x33),DEEP,t))
    # trail arcs right
    for r in range(180,620,72):
        d.ellipse([W-330-r,110-r,W-330+r,110+r],outline=(255,255,255,16),width=2)
    # orange baseline
    d.rectangle([0,H-10,W,H],fill=ORANGE)
    return im,d

def compass(d,cx,cy,r,needle_deg=-38):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(255,255,255,235),width=max(4,r//22))
    for a in range(0,360,30):
        rad=math.radians(a); r1=r*0.88
        d.line([cx+r1*math.cos(rad),cy+r1*math.sin(rad),cx+r*0.97*math.cos(rad),cy+r*0.97*math.sin(rad)],fill=(255,255,255,180),width=3)
    for a in (0,90,180,270):
        rad=math.radians(a)
        tip=(cx+r*1.14*math.cos(rad),cy+r*1.14*math.sin(rad))
        p1=(cx+r*0.16*math.cos(rad+math.pi/2),cy+r*0.16*math.sin(rad+math.pi/2))
        p2=(cx+r*0.16*math.cos(rad-math.pi/2),cy+r*0.16*math.sin(rad-math.pi/2))
        d.polygon([tip,p1,p2],fill=CREAM)
    rad=math.radians(needle_deg)
    tip=(cx+r*0.82*math.cos(rad),cy+r*0.82*math.sin(rad))
    tail=(cx-r*0.62*math.cos(rad),cy-r*0.62*math.sin(rad))
    p1=(cx+r*0.15*math.cos(rad+math.pi/2),cy+r*0.15*math.sin(rad+math.pi/2))
    p2=(cx+r*0.15*math.cos(rad-math.pi/2),cy+r*0.15*math.sin(rad-math.pi/2))
    d.polygon([tip,p1,p2],fill=ORANGE); d.polygon([tail,p1,p2],fill=CREAM)
    d.ellipse([cx-r*0.11,cy-r*0.11,cx+r*0.11,cy+r*0.11],fill=DARK,outline=CREAM,width=3)

def motif(d,kind):
    cx,cy=965,255
    if kind=='gates':
        for i in range(5):
            x=800+i*82; h=150+i*38
            col=ORANGE if i==4 else SAGE
            d.rounded_rectangle([x,cy+150-h,x+56,cy+150],radius=12,fill=col+(255,))
            d.ellipse([x+14,cy+122-h,x+42,cy+150-h],fill=CREAM+(255,))
        compass(d,cx,cy-165,62)
    elif kind=='palette':
        cols=[SAGE,ORANGE,GOLD,(0x0B,0x1F,0x3A),(0xA7,0xC4,0x8A),(0xF5,0xF7,0xF6)]
        for i,c in enumerate(cols):
            x=790+(i%3)*118; y=120+(i//3)*150
            d.rounded_rectangle([x,y,x+96,y+128],radius=16,fill=c+(255,),outline=(255,255,255,90),width=2)
        compass(d,cx,cy+185,54)
    elif kind=='grid':
        for i in range(4):
            for j in range(3):
                x=800+i*92; y=110+j*104
                fill=ORANGE if (i,j)==(2,1) else (SAGE if (i+j)%2 else (0x2E,0x4A,0x3C))
                d.rounded_rectangle([x,y,x+76,y+88],radius=12,fill=fill+(255,))
        compass(d,cx,cy+195,50)
    elif kind=='book':
        d.rounded_rectangle([820,110,1110,400],radius=16,fill=CREAM+(255,))
        d.rectangle([958,110,972,400],fill=SAGE+(255,))
        for i in range(6):
            y=150+i*38; d.line([848,y,930,y],fill=SAGE+(200,),width=7); d.line([1000,y,1082,y],fill=(0x9A,0xB3,0xA4,200),width=7)
        compass(d,cx,cy+195,54)
    elif kind=='shield':
        d.polygon([(cx,95),(cx+130,145),(cx+130,300),(cx,425),(cx-130,300),(cx-130,145)],fill=SAGE+(255,),outline=CREAM+(255,))
        compass(d,cx,255,88)
    elif kind=='gauge':
        d.pieslice([cx-160,cy-160,cx+160,cy+160],180,360,fill=SAGE+(255,))
        d.pieslice([cx-112,cy-112,cx+112,cy+112],180,360,fill=DEEP+(255,))
        rad=math.radians(215); d.line([cx,cy,cx+135*math.cos(rad),cy+135*math.sin(rad)],fill=ORANGE+(255,),width=14)
        d.ellipse([cx-18,cy-18,cx+18,cy+18],fill=CREAM+(255,))
        compass(d,cx,cy+150,56)
    elif kind=='target':
        for r,c in [(165,SAGE),(128,CREAM),(92,ORANGE),(54,CREAM)]:
            d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=c+(255,))
        compass(d,cx,cy,40)
    else:
        compass(d,cx,cy,168)

def wrap(d,text,f,maxw):
    words=text.split(); lines=[]; cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f)<=maxw: cur=t
        else: lines.append(cur); cur=w
    if cur: lines.append(cur)
    return lines

def make(s,out):
    im,d=bg(); motif(d,s['motif'])
    # logo lockup: dark square compass + wordmark + subline
    d.rounded_rectangle([64,48,128,112],radius=14,fill=DEEP+(255,),outline=(255,255,255,160),width=2)
    compass(d,96,80,24)
    d.text((144,50),'JobHunter07',font=SERIF(40),fill=CREAM)
    d.text((146,96),s['sub'],font=SANS(17,700),fill=GOLD)
    # kicker
    d.rounded_rectangle([64,150,64+d.textlength(s['kicker'],font=SANS(20,900))+36,192],radius=21,fill=ORANGE+(255,))
    d.text((82,159),s['kicker'],font=SANS(20,900),fill=(255,255,255))
    # headline
    y=216; size=76 if len(s['head'])<3 else 66
    for i,line in enumerate(s['head']):
        d.text((64,y),line,font=SERIF(size),fill=PEACH if i==s['accent'] else CREAM)
        y+=size+8
    y+=8
    for line in wrap(d,s['body'],SANS(27,500),660):
        d.text((64,y),line,font=SANS(27,500),fill=PALE); y+=36
    # CTA width first so proof chips never run underneath it (image QA Dec 24)
    f=SANS(24,900); cta_w=d.textlength(s['cta'],font=f)+48
    avail=(W-64-cta_w-16)-64
    chip_size=19
    while chip_size>14 and sum(d.textlength(p,font=SANS(chip_size,700))+34+12 for p in s['proof'])-12>avail:
        chip_size-=1
    # proof strip
    y=H-118; x=64
    for p in s['proof']:
        w=d.textlength(p,font=SANS(chip_size,700))+34
        d.rounded_rectangle([x,y,x+w,y+44],radius=12,fill=(255,255,255,28),outline=(255,255,255,110),width=2)
        d.text((x+17,y+9+(19-chip_size)//2),p,font=SANS(chip_size,700),fill=CREAM); x+=w+12
    # CTA right bottom
    w=cta_w
    d.rounded_rectangle([W-64-w,H-118,W-64,H-62],radius=28,fill=ORANGE+(255,))
    d.text((W-64-w+24,H-105),s['cta'],font=f,fill=(255,255,255))
    im.save(out,optimize=True)
    print(out,os.path.getsize(out))

if __name__=='__main__':
    outdir=os.path.join(os.path.dirname(__file__),'cards'); os.makedirs(outdir,exist_ok=True)
    for s in SITES: make(s,os.path.join(outdir,f"og-{s['key']}-v2.png"))
