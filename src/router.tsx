import { createBrowserRouter } from 'react-router-dom';

import Layout from '@/components/layout/Layout';
import { routes } from '@/config/routes';

/**
 * Renders nothing. Shown inside the layout's <main> on the very first load,
 * while the requested page's chunk is still downloading, so the header and
 * footer appear at once and no spinner jumps in.
 */
const renderNothing = () => null;

/**
 * Site routes. The layout is bundled eagerly; each page is a separate
 * chunk loaded through the route's `lazy` property, so page-only
 * libraries stay out of the main bundle. On navigation the router keeps
 * the current page on screen until the next one has loaded.
 */
export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                HydrateFallback: renderNothing,
                lazy: async () => ({
                    Component: (await import('@/pages/Home/HomePage')).default,
                }),
            },
            {
                path: routes.projects,
                HydrateFallback: renderNothing,
                lazy: async () => ({
                    Component: (await import('@/pages/Projects/ProjectsPage')).default,
                }),
            },
            {
                path: routes.contact,
                HydrateFallback: renderNothing,
                lazy: async () => ({
                    Component: (await import('@/pages/Contact/ContactPage')).default,
                }),
            },
        ],
    },
]);
