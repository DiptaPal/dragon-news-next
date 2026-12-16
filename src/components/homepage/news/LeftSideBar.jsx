import banner1 from "@/assets/Banner-1.png";
import banner2 from "@/assets/Banner-2.png";
import banner3 from "@/assets/Banner-3.png";
import Link from "next/link";
import CategoryCard from "./CategoryCard";

const LeftSideBar = ({ categories, activeId }) => {

    return (
        <div>
            <h3 className="text-xl font-semibold text-secondary mb-3">
                All Categories
            </h3>
            <ul className="">
                {
                    categories.map((category) => {
                        return (
                            <Link href={`/category/${category.category_id}`} key={category.category_id} >
                                <li
                                    className={`
                                    ${activeId === category.category_id
                                        && "bg-[#E7E7E7] text-[#403F3F]"
                                        } 
                                    text-xl font-medium text-[#9f9f9f] py-3 rounded w-full px-0 text-center md:text-left md:px-12 cursor-pointer hover:bg-[#e7e7e7] hover:text-[#403f3f]`
                                    }>
                                    {category.category_name}
                                </li>
                            </Link>
                        )
                    })
                }
            </ul>
            <div>
                <CategoryCard banner={banner1} title="Bayern Slams Authorities Over Flight Delay to Club World Cup" />
                <CategoryCard banner={banner2} title="Bayern Slams Authorities Over Flight Delay to Club World Cup" />
                <CategoryCard banner={banner3} title="Bayern Slams Authorities Over Flight Delay to Club World Cup" />
            </div>
        </div>
    );
};

export default LeftSideBar;