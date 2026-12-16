import Image from "next/image";
import { CiCalendar } from "react-icons/ci";

const CategoryCard = ({ banner, title }) => {
    return (
        <div className="my-6 space-y-3">
            <Image
                src={banner}
                width={260}
                height={150}
                alt="Category banner"
                className="w-full h-auto"
            />
            <h2 className="text-xl font-semibold text-secondary">{title}</h2>
            <div className="font-medium flex justify-between items-center">
                <div className="text-secondary">
                    <p>Sports</p>
                </div>
                <div className="text-[#9F9F9F] flex justify-center items-center gap-1">
                    <CiCalendar className="text-2xl" />
                    <span>Jan 4, 2022</span>
                </div>
            </div>
        </div>
    );
};

export default CategoryCard;