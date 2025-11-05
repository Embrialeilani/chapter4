import React from 'react';
import Link from "next/link";

interface MenuItemProps {
    icon: React.ReactNode;
    label: string;
    path: string;
    active?: boolean;
}



const MenuItem = ({ icon, label, path, active }: MenuItemProps) => (
    <Link href={path} className={`flex items-center gap-2 p-2 rounded-md transition-colors ${active ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>
        <span>{icon}</span>
        <span>{label}</span>
    </Link>
);

export default MenuItem;



