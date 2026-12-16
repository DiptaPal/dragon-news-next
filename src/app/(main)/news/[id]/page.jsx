import { getNewsDetailsByCategoryId } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft } from 'react-icons/fa6';

export const generateMetadata = async ({ params }) => {
    const { id } = await params;
    const news = await getNewsDetailsByCategoryId(id);
    return {
        title: `Dragon-News: ${news.title}`,
        description: news.details.slice(0, 160),
    }

}

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;

    const news = await getNewsDetailsByCategoryId(id);

    const { title, image_url, details, category_id } = news

    return (
        <div className="max-w-4xl mx-auto p-6 font-sans text-secondary">

            <h2 className="text-xl font-semibold text-gray-700 mb-5">
                Dragon News
            </h2>

            <div className="card bg-base-100 border border-gray-200 rounded-lg p-6 md:p-8 shadow-none">

                {/* Featured Image */}
                <figure className="w-full overflow-hidden rounded-lg mb-6">
                    <Image
                        src={image_url}
                        width={780}
                        height={350}
                        alt="news image"
                        className="w-full h-87.5 md:h-105 object-cover"
                    />
                </figure>


                <div className="card-body p-0">
                    <h1 className="card-title text-2xl md:text-3xl font-bold text-[#403F3F] leading-snug mb-3">
                        {title}
                    </h1>

                    <p className="text-[#706F6F] text-sm md:text-base leading-relaxed mb-7">
                        {details}
                    </p>

                    <div className="card-actions">
                        <Link href={`/category/${category_id}`} className="btn bg-[#D72050] hover:bg-[#b81942] text-white border-none rounded-none px-6 font-medium text-base normal-case flex items-center gap-2">
                            <FaArrowLeft className="text-sm" />
                            <span>All news in this category</span>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default NewsDetailsPage;