import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import NewsCard from "@/components/homepage/news/NewsCard";
import RightSideBar from "@/components/homepage/news/RightSideBar";
import { getCategories, getNewsByCategoryId } from "@/lib/data";

const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;

    const categories = await getCategories();
    const news = await getNewsByCategoryId(id);

    return (
        <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-3">
                <LeftSideBar categories={categories} activeId={id} />
            </div>
            <div className="col-span-12 md:col-span-6">
                <h3 className="text-xl font-semibold text-secondary mb-3">
                    Dragon News Home
                </h3>
                {news.length > 0 ? news.map((newsItem) => {
                    return (
                        <NewsCard key={newsItem._id} newsItem={newsItem} />
                    );
                })
                    :
                    <h2 className="text-xl font-medium text-yellow-500 text-center my-8">Sorry! No data found 😭.</h2>
                }
            </div>
            <div className="col-span-12 md:col-span-3">
                <h3 className="text-xl font-semibold text-secondary mb-3">
                    Login With
                </h3>
                <RightSideBar />
            </div>
        </div>
    );
};

export default NewsCategoryPage;