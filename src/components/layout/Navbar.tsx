import Link from "next/link";
import { Users } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-white">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-semibold text-xl text-blue-600">
                    <Users className="h-6 w-6" />
                    <span>TalentFlow</span>
                </Link>
                <div className="flex items-center gap-4">
                    {/* Placeholder for future nav items */}
                </div>
            </div>
        </nav>
    );
}
