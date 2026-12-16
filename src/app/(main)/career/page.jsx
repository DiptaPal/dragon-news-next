import Link from "next/link";

const benefits = [
    {
        icon: "🚀",
        title: "Career Growth",
        description:
            "Develop your skills, explore new opportunities, and grow your career with us.",
    },
    {
        icon: "🤝",
        title: "Collaborative Team",
        description:
            "Work with passionate people who value teamwork, creativity, and fresh ideas.",
    },
    {
        icon: "💡",
        title: "Creative Environment",
        description:
            "Bring your ideas to life and contribute to meaningful journalism.",
    },
    {
        icon: "🌍",
        title: "Make an Impact",
        description:
            "Help deliver important stories and keep communities informed.",
    },
];

const values = [
    "Integrity and honesty",
    "Respect and inclusion",
    "Creativity and innovation",
    "Teamwork and collaboration",
    "Accuracy and responsibility",
    "Continuous learning",
];

const jobs = [
    {
        title: "News Reporter",
        department: "Editorial",
        type: "Full-time",
        location: "Office / Hybrid",
        description:
            "Research, investigate, and report news stories with accuracy, fairness, and professionalism.",
    },
    {
        title: "Content Writer",
        department: "Content",
        type: "Full-time",
        location: "Remote / Hybrid",
        description:
            "Create engaging articles, features, and digital content for our readers.",
    },
    {
        title: "Frontend Developer",
        department: "Technology",
        type: "Full-time",
        location: "Remote / Hybrid",
        description:
            "Build and improve responsive user interfaces for the Dragon News digital platform.",
    },
    {
        title: "Social Media Executive",
        department: "Marketing",
        type: "Part-time",
        location: "Office / Hybrid",
        description:
            "Manage social media content and help our stories reach a wider audience.",
    },
];

export const metadata = {
    title: "Dragon-News: Career",
    description: "This is career page of dragon news"
}

const CareerPage = () => {
    return (
        <main className="min-h-screen bg-base-100">

            {/* Hero Section */}
            <section className="bg-base-200">
                <div className="container mx-auto px-5 py-16 md:py-24 text-center">
                    <div className="badge badge-primary badge-outline mb-5">
                        Join Our Team
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                        Build Your Future With{" "}
                        <span className="text-primary">Dragon News</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-base-content/70 leading-8 mb-8">
                        We are always interested in talented, creative, and
                        passionate people who want to make a difference through
                        journalism and technology.
                    </p>

                    <a href="#openings" className="btn btn-primary">
                        Explore Opportunities
                    </a>

                </div>
            </section>

            {/* Introduction */}
            <section className="container mx-auto px-5 py-16">

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                            Careers at Dragon News
                        </p>

                        <h2 className="text-3xl font-bold mb-5">
                            Be Part of Something Meaningful
                        </h2>

                        <p className="text-base-content/70 leading-8 mb-4">
                            At Dragon News, we believe great journalism starts
                            with great people. We aim to create an environment
                            where talented individuals can share ideas, develop
                            their skills, and contribute to meaningful work.
                        </p>

                        <p className="text-base-content/70 leading-8">
                            Whether your passion is writing, reporting, design,
                            marketing, or technology, explore opportunities to
                            become part of our team.
                        </p>
                    </div>

                    <div className="bg-primary/10 rounded-2xl p-10 text-center">
                        <div className="text-7xl mb-5">🐉</div>

                        <h3 className="text-2xl font-bold mb-3">
                            Your Talent. Our Vision.
                        </h3>

                        <p className="text-base-content/70 leading-7">
                            Together, we can create meaningful stories and
                            build better digital experiences.
                        </p>
                    </div>

                </div>
            </section>

            {/* Benefits */}
            <section className="bg-base-200 py-16">

                <div className="container mx-auto px-5">

                    <div className="text-center mb-12">
                        <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                            Why Join Us?
                        </p>

                        <h2 className="text-3xl font-bold">
                            Why Work at Dragon News?
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {benefits.map((benefit) => (
                            <div
                                key={benefit.title}
                                className="card bg-base-100 shadow-sm hover:shadow-lg transition-shadow"
                            >
                                <div className="card-body">
                                    <div className="text-4xl mb-2">
                                        {benefit.icon}
                                    </div>

                                    <h3 className="card-title">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-base-content/70 leading-7">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Company Values */}
            <section className="container mx-auto px-5 py-16">

                <div className="max-w-3xl mx-auto text-center">

                    <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                        Our Culture
                    </p>

                    <h2 className="text-3xl font-bold mb-5">
                        What We Believe In
                    </h2>

                    <p className="text-base-content/70 leading-8 mb-10">
                        Our culture is built around shared values that guide
                        how we work, communicate, and grow together.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 text-left">

                        {values.map((value) => (
                            <div
                                key={value}
                                className="flex items-center gap-3 p-4 rounded-xl bg-base-200"
                            >
                                <span className="text-primary text-xl">✓</span>
                                <span className="font-medium">{value}</span>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* Job Openings */}
            <section id="openings" className="bg-base-200 py-16">

                <div className="container mx-auto px-5">

                    <div className="text-center mb-12">
                        <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                            Join Our Team
                        </p>

                        <h2 className="text-3xl font-bold mb-4">
                            Current Opportunities
                        </h2>

                        <p className="text-base-content/70 max-w-xl mx-auto">
                            Explore our demo job opportunities and find a role
                            that matches your interests and skills.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-5">

                        {jobs.map((job) => (
                            <div
                                key={job.title}
                                className="card bg-base-100 shadow-sm"
                            >
                                <div className="card-body">

                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                                        <div>
                                            <h3 className="text-xl font-bold mb-2">
                                                {job.title}
                                            </h3>

                                            <div className="flex flex-wrap gap-2 mb-3">
                                                <span className="badge badge-primary badge-outline">
                                                    {job.department}
                                                </span>

                                                <span className="badge badge-outline">
                                                    {job.type}
                                                </span>

                                                <span className="badge badge-outline">
                                                    {job.location}
                                                </span>
                                            </div>

                                            <p className="text-base-content/70 leading-7">
                                                {job.description}
                                            </p>
                                        </div>

                                        <div className="shrink-0">
                                            <Link
                                                href="/"
                                                className="btn btn-primary btn-outline"
                                            >
                                                Apply Now
                                            </Link>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>

                    <p className="text-center text-sm text-base-content/60 mt-8">
                        These are sample vacancies for demonstration purposes.
                    </p>

                </div>
            </section>

            {/* Final CTA */}
            <section className="container mx-auto px-5 py-20 text-center">

                <div className="max-w-2xl mx-auto">

                    <div className="text-5xl mb-5">🌟</div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-5">
                        Don&apos;t See the Right Opportunity?
                    </h2>

                    <p className="text-base-content/70 leading-8 mb-8">
                        We welcome talented people who are passionate about
                        journalism, creativity, and technology. Get in touch
                        and introduce yourself.
                    </p>

                    <Link href="/" className="btn btn-primary">
                        Contact Us
                    </Link>

                </div>

            </section>

        </main>
    );
};

export default CareerPage;