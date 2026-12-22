export const viewports = {
  desktop1440: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' as const },
  ipad1180: { name: 'iPad 1180', styles: { width: '1180px', height: '820px' }, type: 'tablet' as const },
  ipad834: { name: 'iPad 834', styles: { width: '834px', height: '1112px' }, type: 'tablet' as const },
  phone390: { name: 'Phone 390', styles: { width: '390px', height: '844px' }, type: 'mobile' as const },
};
export const device = (value: string) => ({
  parameters: { layout: 'fullscreen' as const, viewport: { options: viewports } },
  globals: { viewport: { value, isRotated: false } },
});
