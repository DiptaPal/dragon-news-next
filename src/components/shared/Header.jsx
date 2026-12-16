import logo from "@/assets/logo.png";
import { format } from "date-fns";
import Image from "next/image";

const Header = () => {
    return (
        <div className="text-center py-7 space-y-1">
            <Image src={logo} width={300} height={200} alt="logo" className="mx-auto" />

            <p className="text-lg text-primary">Journalism Without Fear or Favour</p>

            <h4 className="text-xl font-medium">{format(new Date(), "EEEE")},
                <span className="text-secondary"> {format(new Date(), "MMMM dd, yyyy")}</span>
            </h4>
        </div>
    );
};

export default Header;