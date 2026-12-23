'use client';

import {
  Calendar,
  Camera,
  Home,
  Send as Mail,
  Map,
  Music,
  SearchNormal1 as Search,
  Setting as Settings,
} from 'iconsax-react';
import { Dock } from '@/components/ui/dock';

const tile = 'flex h-full w-full items-center justify-center rounded-[28%] bg-primary/10 text-primary';

export default function UiDockDemoPage() {
  return (
    <main dir="rtl" className="flex min-h-[70vh] items-center justify-center bg-background p-8">
      <Dock
        items={[
          { id: 'home', label: 'خانه', active: true, icon: <span className={tile}><Home className="h-1/2 w-1/2" /></span> },
          { id: 'search', label: 'جست‌وجو', icon: <span className={tile}><Search className="h-1/2 w-1/2" /></span> },
          { id: 'camera', label: 'دوربین', icon: <span className={tile}><Camera className="h-1/2 w-1/2" /></span> },
          { id: 'music', label: 'موسیقی', icon: <span className={tile}><Music className="h-1/2 w-1/2" /></span> },
          { id: 'calendar', label: 'تقویم', active: true, icon: <span className={tile}><Calendar className="h-1/2 w-1/2" /></span> },
          { id: 'mail', label: 'ایمیل', icon: <span className={tile}><Mail className="h-1/2 w-1/2" /></span> },
          { id: 'map', label: 'نقشه', icon: <span className={tile}><Map className="h-1/2 w-1/2" /></span> },
          { id: 'settings', label: 'تنظیمات', icon: <span className={tile}><Settings className="h-1/2 w-1/2" /></span> },
        ]}
      />
    </main>
  );
}
