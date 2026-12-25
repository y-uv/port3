// What a chat or a post shows when a page of the site is shared.
export const share = (title: string, description: string) => ({ type: 'website' as const, siteName: 'Yuval Smith', title, description, images: [{ url: '/share.png', width: 1200, height: 630, alt: 'Hi, I’m Yuval. I’m a software engineer.' }] });
