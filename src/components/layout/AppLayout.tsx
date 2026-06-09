import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SidebarNavigation } from '@/components/layout/SidebarNavigation';
import { BottomNavigation } from '@/components/layout/BottomNavigation';
import { useAppStore } from '@/store/useAppStore';

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -8 },
};

export function AppLayout() {
  const user = useAppStore(s => s.user);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user || !user.onboardingComplete) {
      if (location.pathname !== '/onboarding') {
        navigate('/onboarding', { replace: true });
      }
    }
  }, [user, navigate, location.pathname]);

  const isOnboarding = location.pathname === '/onboarding';

  if (isOnboarding) return <Outlet />;

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNavigation />

      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="max-w-2xl mx-auto w-full px-4 py-6 pb-24 lg:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
