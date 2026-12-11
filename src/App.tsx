import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { RouterProvider } from 'react-router-dom';

import LanguageProvider from '@/i18n/LanguageProvider.tsx';
import { router } from '@/router';
import ThemeProvider from '@/theme/ThemeProvider';

function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                {/**
                  * Motion follows the system's reduced-motion setting, and only
                  * its DOM animation features are bundled: use `m.*`, not `motion.*`.
                  */}
                <MotionConfig reducedMotion="user">
                    <LazyMotion features={domAnimation} strict>
                        <RouterProvider router={router} />
                    </LazyMotion>
                </MotionConfig>
            </LanguageProvider>
        </ThemeProvider>
    );
}

export default App;
