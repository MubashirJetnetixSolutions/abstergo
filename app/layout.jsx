import './globals.css';
import './navigation-polish.css';
import SiteEnhancements from '../components/SiteEnhancements';
import MotionLifecycle from '../components/MotionLifecycle';
import MotionPreference from '../components/MotionPreference';
export const metadata = {
  icons: {
    icon: [{ url: '/abstergo-favicon.png', type: 'image/png' }],
    shortcut: '/abstergo-favicon.png',
    apple: '/abstergo-favicon.png',
  },
  title: 'Abstergo Technology — Technology, chosen intelligently.',
  description:
    'High-performance technology, expert advice and lasting support—designed around what you actually need.',
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          id="abstergo-motion-preference"
          dangerouslySetInnerHTML={{
            __html: `try{var p=localStorage.getItem('abstergo-motion-preference');if(p==='full')document.documentElement.setAttribute('data-motion',p)}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <MotionLifecycle />
        <MotionPreference />
        <SiteEnhancements />
      </body>
    </html>
  );
}
