import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, UtensilsCrossed, Dumbbell, Activity, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/meals', icon: UtensilsCrossed, label: 'Meals' },
  { path: '/workout', icon: Dumbbell, label: 'Workout' },
  { path: '/analysis', icon: Activity, label: 'Analysis' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function BottomNavigation() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-sidebar/95 backdrop-blur-xl">
      <div className="flex items-center justify-around px-2 py-2 safe-area-inset-bottom">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className="flex-1">
            {({ isActive }) => (
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="flex flex-col items-center gap-1 py-1 px-2"
              >
                <div className={cn(
                  'relative flex items-center justify-center w-10 h-8 rounded-xl transition-all duration-200',
                  isActive ? 'bg-primary/15' : ''
                )}>
                  {isActive && (
                    <motion.div
                      layoutId="bottom-nav-pill"
                      className="absolute inset-0 bg-primary/15 rounded-xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <item.icon
                    size={20}
                    className={cn(
                      'relative z-10 transition-colors duration-200',
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    )}
                  />
                </div>
                <span className={cn(
                  'text-xs font-medium transition-colors duration-200',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}>
                  {item.label}
                </span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
