
import Link from "next/link";

const categories = [
    {
        name: "Breaking News",
        description: "Stay updated with the latest important events.",
        icon: "📰",
    },
    {
        name: "Business",
        description: "Explore business trends and economic updates.",
        icon: "📈",
    },
    {
        name: "Technology",
        description: "Discover innovations and digital developments.",
        icon: "💻",
    },
    {
        name: "Sports",
        description: "Follow sports news, results, and highlights.",
        icon: "⚽",
    },
    {
        name: "Entertainment",
        description: "Explore stories from film, music, and culture.",
        icon: "🎬",
    },
    {
        name: "Education",
        description: "Read about education and learning opportunities.",
        icon: "🎓",
    },
];

const values = [
    {
        title: "Accuracy",
        description:
            "We aim to share reliable information and check facts before publishing.",
        icon: "✓",
    },
    {
        title: "Independence",
        description:
            "We believe journalism should report without fear or favour.",
        icon: "⚖",
    },
    {
        title: "Fairness",
        description:
            "We aim to present stories with balance, respect, and honesty.",
        icon: "🤝",
    },
];

export const metadata = {
    title: "Dragon-News: About-US",
    description: "This is about us page of dragon news"
}

const AboutUsPage = () => {
    return (
        <main className="min-h-screen bg-base-100">
            {/* Hero Section */}
            <section className="bg-base-200">
                <div className="container mx-auto px-5 py-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        Journalism Without Fear or Favour
                    </h1>

                    <p className="max-w-2xl mx-auto text-base-content/70 leading-8">
                        Bringing you the stories that matter, with a commitment to
                        accuracy, fairness, and responsible journalism.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="container mx-auto px-5 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-primary font-semibold mb-2 uppercase tracking-wider">
                            Who We Are
                        </p>

                        <h2 className="text-3xl font-bold mb-5">
                            Welcome to Dragon News
                        </h2>

                        <p className="text-base-content/70 leading-8 mb-4">
                            At Dragon News, we believe everyone deserves access to
                            accurate, reliable, and up-to-date information. Our mission
                            is to keep readers informed about the events and stories
                            shaping our world.
                        </p>

                        <p className="text-base-content/70 leading-8">
                            We cover a wide range of topics, including breaking news,
                            politics, business, technology, sports, entertainment,
                            education, health, and lifestyle.
                        </p>

                        <Link href="/" className="btn btn-primary mt-7">
                            Explore Latest News
                        </Link>
                    </div>

                    <div className="bg-primary/10 rounded-2xl p-10 text-center">
                        <div className="text-7xl mb-5">🐉</div>
                        <h3 className="text-2xl font-bold mb-3">
                            News That Matters
                        </h3>
                        <p className="text-base-content/70 leading-7">
                            Informing readers, sharing perspectives, and keeping
                            communities connected.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="bg-base-200 py-16">
                <div className="container mx-auto px-5 text-center max-w-3xl">
                    <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                        Our Purpose
                    </p>

                    <h2 className="text-3xl font-bold mb-5">Our Mission</h2>

                    <p className="text-base-content/70 leading-8">
                        Our mission is to deliver trustworthy news with accuracy,
                        fairness, and transparency. We aim to provide meaningful
                        information that helps readers understand the world and
                        make informed decisions.
                    </p>
                </div>
            </section>

            {/* Categories */}
            <section className="container mx-auto px-5 py-16">
                <div className="text-center mb-10">
                    <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                        Our Coverage
                    </p>
                    <h2 className="text-3xl font-bold">What We Cover</h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <div
                            key={category.name}
                            className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-shadow"
                        >
                            <div className="card-body">
                                <div className="text-4xl mb-2">{category.icon}</div>
                                <h3 className="card-title">{category.name}</h3>
                                <p className="text-base-content/70">
                                    {category.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values */}
            <section className="bg-base-200 py-16">
                <div className="container mx-auto px-5">
                    <div className="text-center mb-10">
                        <p className="text-primary font-semibold uppercase tracking-wider mb-2">
                            What Guides Us
                        </p>
                        <h2 className="text-3xl font-bold">Our Values</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="card bg-base-100 shadow-sm"
                            >
                                <div className="card-body items-center text-center">
                                    <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold">
                                        {value.icon}
                                    </div>

                                    <h3 className="card-title mt-3">{value.title}</h3>

                                    <p className="text-base-content/70 leading-7">
                                        {value.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="container mx-auto px-5 py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Stay Informed with Dragon News
                </h2>

                <p className="max-w-xl mx-auto text-base-content/70 leading-7 mb-7">
                    Thank you for choosing Dragon News. Explore our latest stories
                    and stay connected with what is happening around the world.
                </p>

                <Link href="/" className="btn btn-primary">
                    Read Latest News
                </Link>
            </section>
        </main>
    );
};

export default AboutUsPage;