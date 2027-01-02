import {
  Bookmark,
  Calendar,
  Compass,
  PlusCircle,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";

function Navbar() {
  return (
    <div className="sticky top-0 z-4 w-full bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18">
       
        <div className="flex gap-4">

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-tr from-[#E65100] to-[#FF8A65] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-[#111] leading-tight">
                EventSphere
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-stone-500">
                Curated Conclaves
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/explore"
              className="px-3.5 py-2 text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 hover:bg-black/3"
            >
              <Compass className="w-4 h-4" />
              <span>Explore</span>
            </Link>

            <Link
              to="/schedule"
              className="px-3.5 py-2 text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 hover:bg-black/3"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule</span>
            </Link>

            <Link
              to="/favorites"
              className="px-3.5 py-2 text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 hover:bg-black/3"
            >
              <Bookmark className="w-4 h-4" />
              <span>Saved</span>
            </Link>

            <Link
              to="/profile"
              className="px-3.5 py-2 text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 hover:bg-black/3"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </Link>
          </div>

      

        <div className="hidden lg:flex items-center gap-3 flex-1 max-w-sm mx-6 relative">
          <form action="" className="w-full relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search categories, events, venues..."
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 text-[#222] placeholder-stone-400 outline-none transition-all shadow-xs"
            />
          </form>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-dashed hover:border-[#E65100] hover:text-[#E65100]"
          >
            <Link to="/create-event">
              <PlusCircle className="w-4 h-4" />
              <span>Host Event</span>
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 text-stone-600 border border-[#DDD9CE] select-none shadow-xs">
            Coming Soon
          </span>
          
            </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
