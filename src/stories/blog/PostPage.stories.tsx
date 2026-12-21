import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import PostPage, {
  Header, TitleCard, ShareEntry, TagChips, Hero, PlacementCard, BodyComponents,
  DoThisToday, SourcesGoDeeperFaq, ReaderCard, Comments, RelatedPosts, Footer, ShareSheet,
  SidebarSupporter, SidebarToc, SidebarAuthor, SidebarStopApplying, SidebarCategories,
  SidebarLatest, SidebarConversation, SidebarBook, SidebarSlack, SidebarSponsor,
} from '../../components/blog/post-page/PostPage';

// Blog > Post Page — chosen Sage Header design. options.md = desktop mocks
// only; different devices live here as device stories/viewports.
const viewports = {
  desktop1440: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' as const },
  ipad1180: { name: 'iPad 1180', styles: { width: '1180px', height: '820px' }, type: 'tablet' as const },
  ipad834: { name: 'iPad 834', styles: { width: '834px', height: '1112px' }, type: 'tablet' as const },
  phone390: { name: 'Phone 390', styles: { width: '390px', height: '844px' }, type: 'mobile' as const },
};
const device = (value: string) => ({
  parameters: { layout: 'fullscreen' as const, viewport: { options: viewports } },
  globals: { viewport: { value, isRotated: false } },
});
const meta = {
  title: 'Blog/Post Page', component: PostPage,
  parameters: { layout: 'fullscreen', viewport: { options: viewports } },
} satisfies Meta<typeof PostPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FullPageDesktop: Story = { ...device('desktop1440'), render: () => <PostPage /> };
export const FullPageIPad1180: Story = { ...device('ipad1180'), name: 'Full Page iPad 1180', render: () => <PostPage /> };
export const FullPageIPad834: Story = { ...device('ipad834'), name: 'Full Page iPad 834', render: () => <PostPage /> };
export const FullPagePhone: Story = { ...device('phone390'), render: () => <PostPage /> };
export const ShareOpenDesktop: Story = { ...device('desktop1440'), name: 'Share Sheet Open Desktop', render: () => <PostPage shareOpen /> };
export const ShareOpenIPad: Story = { ...device('ipad834'), name: 'Share Sheet Open iPad', render: () => <PostPage shareOpen /> };
export const ShareOpenPhone: Story = { ...device('phone390'), name: 'Share Sheet Open Phone', render: () => <PostPage shareOpen /> };

const wrap = (node: React.ReactNode) => <div className="bpp" style={{padding:24}}>{node}</div>;
export const HeaderStory: Story = { name: 'Header', render: () => wrap(<Header />) };
export const TitleCardStory: Story = { name: 'Title Card', render: () => wrap(<TitleCard />) };
export const ShareEntryStory: Story = { name: 'Share Entry', render: () => wrap(<ShareEntry />) };
export const TagChipsStory: Story = { name: 'Tag Chips', render: () => wrap(<TagChips />) };
export const HeroStory: Story = { name: 'Hero', render: () => wrap(<Hero />) };
export const PlacementStory: Story = { name: 'Placement Card', render: () => wrap(<PlacementCard />) };
export const BodyStory: Story = { name: 'Body Components', render: () => wrap(<BodyComponents />) };
export const DoTodayStory: Story = { name: 'Do This Today', render: () => wrap(<DoThisToday />) };
export const SourcesStory: Story = { name: 'Sources Go Deeper FAQ', render: () => wrap(<SourcesGoDeeperFaq />) };
export const ReaderStory: Story = { name: 'Reader Card', render: () => wrap(<ReaderCard />) };
export const CommentsStory: Story = { name: 'Comments', render: () => wrap(<Comments />) };
export const RelatedStory: Story = { name: 'Related Posts', render: () => wrap(<RelatedPosts />) };
export const SidebarSupporterStory: Story = { name: 'Sidebar Supporter', render: () => wrap(<SidebarSupporter />) };
export const SidebarTocStory: Story = { name: 'Sidebar On This Trail TOC', render: () => wrap(<SidebarToc />) };
export const SidebarAuthorStory: Story = { name: 'Sidebar Author', render: () => wrap(<SidebarAuthor />) };
export const SidebarStopStory: Story = { name: 'Sidebar Stop Applying Dual CTA', render: () => wrap(<SidebarStopApplying />) };
export const SidebarCategoriesStory: Story = { name: 'Sidebar Categories', render: () => wrap(<SidebarCategories />) };
export const SidebarLatestStory: Story = { name: 'Sidebar Latest Posts', render: () => wrap(<SidebarLatest />) };
export const SidebarConversationStory: Story = { name: 'Sidebar Conversation Links', render: () => wrap(<SidebarConversation />) };
export const SidebarBookStory: Story = { name: 'Sidebar Book', render: () => wrap(<SidebarBook />) };
export const SidebarSlackStory: Story = { name: 'Sidebar Slack', render: () => wrap(<SidebarSlack />) };
export const SidebarSponsorStory: Story = { name: 'Sidebar Sponsor', render: () => wrap(<SidebarSponsor />) };
export const FooterStory: Story = { name: 'Footer', render: () => wrap(<Footer />) };
export const ShareSheetStory: Story = { name: 'Share Sheet', render: () => <div className="bpp"><ShareSheet /></div> };
