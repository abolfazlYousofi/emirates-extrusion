import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Emirates Extrusion | Aluminium Solutions',
  description: 'Aluminium extrusion profiles and integrated finishing solutions for architectural and industrial applications across the UAE and GCC.'
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
