"use client"
import rightBg from "@/assets/bg.png";
import classPhoto from "@/assets/class.png";
import playgroundPhoto from "@/assets/playground.png";
import swimmingPhoto from "@/assets/swimming.png";
import { createAuthClient } from "better-auth/client";
import Image from "next/image";
import { FaFacebookF, FaGithub, FaGoogle, FaInstagram, FaTwitter } from "react-icons/fa";

const RightSideBar = () => {

    const authClient = createAuthClient();

    const handleGoogleLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
    }

    const handleGithubLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "github"
        })
    }

    return (
        <div>
            {/* login */}
            <div className="space-y-2">
                <button
                    onClick={handleGoogleLogin}
                    className="flex justify-center items-center gap-2 text-blue-500 border border-blue-500 rounded py-1 cursor-pointer w-full">
                    <FaGoogle size={20} />
                    <p>Login With Google</p>
                </button>
                <button
                    onClick={handleGithubLogin}
                    className="flex justify-center items-center gap-2 text-secondary border border-secondary rounded py-1 cursor-pointer w-full">
                    <FaGithub size={20} />
                    <p>Login With Github</p>
                </button>
            </div>

            {/* Find Us */}
            <h3 className="text-xl font-medium text-secondary my-5">
                Find Us On
            </h3>
            <div className="border border-[#E7E7E7] rounded">
                <div className="flex items-center justify-start gap-2 p-4">
                    <div className="bg-[#f3f3f3] p-1 inline-block rounded-full">
                        <FaFacebookF size={20} className="text-blue-500" />
                    </div>
                    <p className="text-primary font-medium">Facebook</p>
                </div>
                <div className="flex items-center justify-start gap-2 p-4 border-y border-[#E7E7E7]">
                    <div className="bg-[#f3f3f3] p-1 inline-block rounded-full">
                        <FaTwitter size={20} className="text-[#58A7DE]" />
                    </div>
                    <p className="text-primary font-medium">Twitter</p>
                </div>
                <div className="flex items-center justify-start gap-2 p-4">
                    <div className="bg-[#f3f3f3] p-1 inline-flex rounded-full">
                        <svg width="0" height="0" className="absolute">
                            <defs>
                                <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="6.25%" stopColor="#D82D7E" />
                                    <stop offset="100%" stopColor="#FBA756" />
                                </linearGradient>
                            </defs>
                        </svg>

                        <FaInstagram
                            size={20}
                            style={{ fill: "url(#instagram-gradient)" }}
                        />
                    </div>
                    <p className="text-primary font-medium">Instagram</p>
                </div>
            </div>

            {/* Q Zone */}
            <div className="bg-[#F3F3F3] p-3 mt-5">
                <h3 className="text-xl font-semibold text-secondary mb-5">Q-Zone</h3>
                <Image src={swimmingPhoto} width={235} height={190} alt="swimming" className="w-full h-auto" />
                <Image src={classPhoto} width={235} height={190} alt="class" className="w-full h-auto my-5" />
                <Image src={playgroundPhoto} width={235} height={190} alt="class" className="w-full h-auto my-5" />
            </div>
            <div>
                <Image src={rightBg} width={235} height={500} alt="class" className="w-full h-auto my-5" />
            </div>
        </div>
    );
};

export default RightSideBar;