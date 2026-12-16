"use client"
import userAvatar from "@/assets/user.png";
import { authClient } from "@/lib/auth-client";
import Image from 'next/image';
import Link from "next/link";
import NavLink from "./NavLink";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const Navbar = () => {


    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const router = useRouter();

    // Logout handler
    const handleLogout = async () => {
        try {
            const { error } = await authClient.signOut();

            if (error) {
                toast.error("Logout failed!");
                return;
            }

            toast.success("Logged out successfully!");

            router.replace("/login");
            router.refresh();

        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="mt-7 mb-12 flex flex-col sm:flex-row justify-between items-center gap-4 lg:gap-0">
            <div className="hidden sm:block"></div>
            <ul className="flex justify-center items-center text-lg text-primary gap-4">
                <li>
                    <NavLink href={"/"}>Home</NavLink>
                </li>
                <li>
                    <NavLink href={"/about-us"}>About</NavLink>
                </li>
                <li>
                    <NavLink href={"/career"}>Career</NavLink>
                </li>
            </ul>
            <div className="flex items-center justify-center gap-1.5">
                <div className="flex items-center gap-3 shadow-xl bg-stone-200 rounded px-2 py-1">
                    {/* User Avatar */}
                    <div className="avatar">
                        <div className="w-7 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                            <Image
                                src={user?.image || userAvatar}
                                width={30}
                                height={30}
                                alt="User avatar"
                            />
                        </div>
                    </div>

                    {/* User Name */}
                    <div>
                        <p className="text-xs font-semibold text-secondary">
                            {user?.name || "Guest User"}
                        </p>
                        <p className="text-xs text-gray-500">
                            {user?.email || "Not logged in"}
                        </p>
                    </div>
                </div>
                {
                    user ? (
                        <button onClick={handleLogout} className="bg-secondary py-1.5 px-8 text-white text-xl font-semibold cursor-pointer">Logout</button>
                    ) : (
                        <Link href={"/login"}><button className="bg-secondary py-1.5 px-8 text-white text-xl font-semibold cursor-pointer">Login</button></Link>
                    )
                }
            </div>
        </div>
    );
};

export default Navbar;