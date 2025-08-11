"use client";  // This directive ensures that the component is treated as a client-side component

import React from 'react';
import { useRouter } from 'next/navigation';  // Import useRouter from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Store,
  Settings,
} from 'lucide-react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '../ui/sidebar';

interface AdminNavItem {
  name: string;
  path: string;
  icon: React.ComponentType;
}

const adminNavItems: AdminNavItem[] = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Users', path: '/admin/users', icon: Users },
  { name: 'Stores', path: '/admin/stores', icon: Store },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

const AdminSidebar = () => {
  const router = useRouter();  // Use useRouter to handle navigation
  
  const handleNavigation = (path: string) => {
    router.push(path);  // Navigate to the specified path
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="text-xl font-bold text-primary-500">Admin Panel</div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminNavItems.map((item) => {
                // const isActive = router.asPath === item.path;  // Check if the current path is active
                const isActive = true;
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      tooltip={item.name}
                      onClick={() => handleNavigation(item.path)}  // Use handleNavigation to navigate
                    >
                      <div>
                        <Icon />
                        <span>{item.name}</span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AdminSidebar;
