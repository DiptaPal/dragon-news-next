import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { FiBookmark, FiShare2 } from "react-icons/fi";
import { IoEye } from "react-icons/io5";

const NewsCard = ({ newsItem }) => {
    const { _id, author, title, image_url, rating, total_view } = newsItem;

    const published_date = author?.published_date?.split(" ")[0];
    return (
        <div className="w-full border border-[#F3F3F3] rounded mb-7">
            {/* Top Author Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#F3F3F3]">
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="w-10 h-10 rounded-full">
                            <Image
                                src={author?.img}
                                width={40}
                                height={40}
                                alt="author"
                            />
                        </div>
                    </div>
                    <div>
                        <h2 className="font-semibold text-secondary leading-tight">
                            {author?.name}
                        </h2>
                        <p className="text-sm text-primary mt-0.5">{published_date}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-neutral-500">
                    <button
                        type="button"
                        aria-label="Bookmark article"
                        className="btn btn-ghost btn-xs btn-circle text-neutral-500 hover:text-neutral-800"
                    >
                        <FiBookmark className="w-6 h-6" />
                    </button>
                    <button
                        type="button"
                        aria-label="Share article"
                        className="btn btn-ghost btn-xs btn-circle text-neutral-500 hover:text-neutral-800"
                    >
                        <FiShare2 className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Card Body */}
            <div className="card-body px-4 py-0 gap-3.5">
                {/* Headline */}
                <h1 className="text-xl font-bold text-secondary leading-snug pt-4 pb-4">
                    {title}
                </h1>

                {/* Feature Image */}
                <figure className="rounded overflow-hidden bg-neutral-200">
                    <Image
                        src={image_url}
                        width={320}
                        height={260}
                        alt="Person holding smartphone displaying news in front of a laptop"
                        className="w-full h-full object-fill"
                    />
                </figure>

                {/* Excerpt & Read More */}
                <div className="space-y-2.5 pt-1">
                    <p className="text-sm text-primary leading-relaxed line-clamp-4 text-justify">
                        {newsItem?.details}
                    </p>

                    <Link
                        href={`/news/${_id}`}
                        className="inline-block font-semibold text-[#FF8C47] hover:underline cursor-pointer"
                    >
                        Read More
                    </Link>
                </div>

                {/* Divider */}
                <div className="my-[0.6px] bg-[#E7E7E7] pt-[1.5px]" />

                {/* Footer: Rating & Views */}
                <div className="flex items-center justify-between pt-0.5">
                    <div className="flex items-center gap-2">
                        <div
                            className="flex items-center gap-1 text-[#ff7a45]"
                            aria-label="Rating 4.9 out of 5"
                        >
                            <FaStar className="w-4 h-4" />
                            <FaStar className="w-4 h-4" />
                            <FaStar className="w-4 h-4" />
                            <FaStar className="w-4 h-4" />
                            <FaStar className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-primary ml-1">
                            {rating?.number}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-neutral-600 mb-3.5">
                        <IoEye className="w-5 h-5" />
                        <span className="font-medium text-primary">{total_view}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;