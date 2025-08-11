"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RoleProvider } from "@/context/RoleContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "react-hot-toast";
import RoleBasedRouting from "@/components/RoleBasedRouting";
import { MuiThemeProvider } from "./ui/MuiThemeProvider";
import { Navbar } from "./layout/navbar";
import { Route, Routes } from 'react-router-dom';
import { SidebarProvider } from "./ui/sidebar";
import { AuthProvider } from "@/context/AuthContext";
import { Toast, ToastProvider } from "./ui/toast";
import { SessionProvider } from "next-auth/react";

import Loading from "./Loading";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <SessionProvider>
                <RoleProvider>
                    <ToastProvider>
                        <AuthProvider>
                            <RoleBasedRouting>
                                <TooltipProvider>
                                    <Toaster />
                                    <MuiThemeProvider>
                                        <SidebarProvider>
                                            
                                            {children}
                                            <Toast />
                                        </SidebarProvider>
                                    </MuiThemeProvider>
                                </TooltipProvider>
                            </RoleBasedRouting>
                        </AuthProvider>
                    </ToastProvider>
                </RoleProvider>
            </SessionProvider>
        </QueryClientProvider>
    );
}
