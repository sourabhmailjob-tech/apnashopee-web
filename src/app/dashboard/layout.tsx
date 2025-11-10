'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutGrid, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const navItems = [
    { href: '/dashboard', label: 'Overview', icon: LayoutGrid },
    { href: '/dashboard/profile', label: 'Profile', icon: User },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
            <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-8">
                <aside className="md:col-span-1">
                    <Card>
                      <CardContent className="p-2">
                        <nav className="flex flex-col gap-1">
                            {navItems.map(item => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-primary",
                                        pathname === item.href && "bg-muted text-primary"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </nav>
                       </CardContent>
                    </Card>
                </aside>
                <main className="md:col-span-3 lg:col-span-4">
                    {children}
                </main>
            </div>
        </div>
    );
}
