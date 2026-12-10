import { CalendarClock, Send, ShieldCheck, ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function LandingPage() {

    return (
        <main className="min-h-screen bg-[#F7F9FC] flex items-center justify-center px-5 py-2">
            <div className="w-full max-w-6xl min-h-[620px] max-h-[760px] bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden grid lg:grid-cols-2">

                {/* Left Section */}
                <section className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-[#0A66C2] flex items-center justify-center">
                                <FaLinkedin className="text-white" size={24} />
                            </div>
                            <div>
                                <h2 className="font-bold text-xl text-slate-900">
                                    LinkedIn Post Scheduler
                                </h2>
                                <p className="text-xs text-slate-500">
                                    LinkedIn Post Scheduler
                                </p>
                            </div>
                        </div>

                        <div className="mt-16 lg:mt-20">
                            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-[#0A66C2] px-4 py-2 text-xs font-semibold mb-6">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                SMART SOCIAL PUBLISHING
                            </div>

                            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                                Your LinkedIn.
                                <br />
                                Your Voice.
                                <br />
                                <span className="text-[#0A66C2]">
                                    Perfectly Timed.
                                </span>
                            </h1>

                            <p className="mt-6 text-slate-500 text-base leading-7 max-w-md">
                                Plan your content, schedule your posts, and
                                stay consistent on LinkedIn. Connect your
                                account and manage your professional presence
                                from one simple workspace.
                            </p>

                            <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0755A0]">
                                <FaLinkedin size={21} />
                                Continue with LinkedIn
                                <ArrowRight size={18} />
                            </Link>

                            <div className="flex items-center gap-2 mt-5 text-sm text-slate-400">
                                <ShieldCheck size={17} className="text-green-600" />
                                Secure authentication via LinkedIn OAuth 2.0
                            </div>
                        </div>
                    </div>
                </section>

                {/* Right Section */}
                <section className="hidden lg:flex relative bg-gradient-to-br from-[#0755A0] via-[#0A66C2] to-[#064B91] items-center justify-center p-12 overflow-hidden">
                    <div className="absolute -top-24 -right-20 w-80 h-80 bg-white/10 rounded-full blur-2xl" />
                    <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-300/20 rounded-full blur-2xl" />

                    <div className="relative w-full max-w-md">
                        <div className="text-white/70 text-sm font-medium tracking-widest uppercase mb-5">
                            Simplify your workflow
                        </div>

                        <h2 className="text-3xl font-bold text-white leading-snug mb-10">
                            Everything you need to stay visible and consistent.
                        </h2>

                        {/* Feature cards */}
                        <div className="space-y-5">
                            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex gap-4 items-start">
                                <div className="bg-white/15 rounded-xl p-3">
                                    <CalendarClock className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold">
                                        Schedule with ease
                                    </h3>
                                    <p className="text-blue-100 text-sm mt-1 leading-6">
                                        Choose the perfect date and time for your
                                        LinkedIn content.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex gap-4 items-start">
                                <div className="bg-white/15 rounded-xl p-3">
                                    <Send className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold">
                                        Publish effortlessly
                                    </h3>
                                    <p className="text-blue-100 text-sm mt-1 leading-6">
                                        Publish your posts directly to your
                                        LinkedIn profile.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex gap-4 items-start">
                                <div className="bg-white/15 rounded-xl p-3">
                                    <ShieldCheck className="text-white" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold">
                                        Your account, your control
                                    </h3>
                                    <p className="text-blue-100 text-sm mt-1 leading-6">
                                        Connect securely and manage your content
                                        with confidence.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="text-blue-100/70 text-xs mt-10 text-center">
                            One workspace. Better consistency. Stronger presence.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
