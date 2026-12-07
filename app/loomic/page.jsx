import LoomicExperience from '../../components/LoomicExperience';
export const metadata = {
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3C/svg%3E",
        type: 'image/svg+xml',
      },
    ],
    shortcut: [],
    apple: [],
  },
  title: 'Loomic — Infinite Innovation',
  description:
    'Essentials engineered for modern performance. Discover the Loomic ecosystem: Voltis power, Pulse sound, Precision workspaces and Ergona comfort.',
};
export default function Loomic() {
  return <LoomicExperience />;
}
