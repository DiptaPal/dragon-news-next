import Marquee from "react-fast-marquee";

const BreakingNews = async () => {

    const response = await fetch("https://openapi.programming-hero.com/api/news");
    const news = await response.json();

    const breakingNews = news.filter(n => n.others_info.is_trending === true);

    return (
        <div className="flex items-center gap-3 bg-[#F3F3F3] p-4">
            <button className="text-xl font-medium py-2 px-6 bg-[#D72050] text-white">Latest</button>
            <Marquee className="font-semibold" pauseOnHover={true}>
                {
                    breakingNews.map((news) => (
                        <span key={news.id} className="mx-2">
                            {news.title}.
                        </span>
                    ))
                }
            </Marquee>
        </div>
    );
};

export default BreakingNews;