import type { ReactNode } from "react";
import AdminSubNav from "@/components/admin/AdminSubNav";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-slate-50/60">
            <AdminSubNav />
            {children}
        </div>
    );
}

