import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { navigationSections } from "../../config/navigation";
import { SeedlingBotanical, SidebarFieldPattern } from "../illustrations/SeedlingBotanical";
import { SidebarBrand } from "./SidebarBrand";
import { SidebarNavItem } from "./SidebarNavItem";
import { SidebarProfile } from "./SidebarProfile";

interface SidebarContentProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  onClose?: () => void;
}

function SidebarContent({ activePage, onNavigate, onClose }: SidebarContentProps) {
  return (
    <div className="relative z-10 flex h-full flex-col">
      <div className="flex items-center justify-between pr-3">
        <SidebarBrand />
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3" aria-label="Primary navigation">
        {navigationSections.map((section) => (
          <div key={section.id} className="mb-2">
            <p className="px-3 pb-1.5 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <SidebarNavItem
                  key={item.id}
                  item={item}
                  active={activePage === item.id}
                  onNavigate={onNavigate}
                />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="hidden shrink-0 px-4 pb-1 pt-2 min-[400px]:block">
        <SeedlingBotanical />
      </div>

      <SidebarProfile />
    </div>
  );
}

interface AppSidebarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function AppSidebar({ activePage, onNavigate, mobileOpen, onMobileClose }: AppSidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onMobileClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onMobileClose]);

  return (
    <>
      {/* Desktop: static sidebar */}
      <aside className="relative hidden w-60 shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#1F4230] via-[#162E20] to-[#102519] text-white lg:flex">
        <SidebarFieldPattern />
        <SidebarContent activePage={activePage} onNavigate={onNavigate} />
      </aside>

      {/* Mobile: slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 h-full w-full bg-black/50"
              aria-label="Close navigation"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.2, ease: "easeOut" }}
              className="relative flex h-full w-72 max-w-[85vw] flex-col overflow-hidden bg-gradient-to-b from-[#1F4230] via-[#162E20] to-[#102519] text-white shadow-2xl"
            >
              <SidebarFieldPattern />
              <SidebarContent activePage={activePage} onNavigate={onNavigate} onClose={onMobileClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
