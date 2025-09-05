import { HiHome, HiMagnifyingGlass, HiStar, HiPlayCircle, HiTv} from "react-icons/hi2";
import { HiPlus, HiDotsVertical  } from "react-icons/hi";
import logo from "../assets/images/logo.png";
import user from "../assets/images/user.jpg"
import HeaderItem from "./HeaderItem.tsx";
import {useState} from "react";

import type { ElementType } from "react";

type headerItem = {
    name: string,
    Icon: ElementType,
}


function Header() {
    const [toggle, setToggle] = useState(false);

    function handleClick(): void {
        setToggle(toggle => !toggle);
    }

    const menu: headerItem[] = [
        {
            name: "HOME",
            Icon: HiHome,
        },
        {
            name: "SEARCH",
            Icon: HiMagnifyingGlass,
        },
        {
            name: "WATCH LIST",
            Icon: HiPlus,
        },
        {
            name: "ORIGINALS",
            Icon: HiStar,
        },
        {
            name: "MOVIES",
            Icon: HiPlayCircle,
        },
        {
            name: "SERIES",
            Icon: HiTv,
        }
    ]

    return <div className={"flex items-center justify-between p-8"}>
        <div className={"flex items-center gap-8"}>
            <img src={logo} alt={"disney+ logo"} className={"w-[86px] sm:w-[115px] object-cover"} />
            <div className={"hidden lg:flex gap-8 items-center"}>
                {menu.map((curr, id) => (
                    <HeaderItem name={curr.name} Icon={curr.Icon} key={id}/>
                ))}
            </div>
            <div className={"flex lg:hidden gap-4 sm:gap-8 items-center"}>
                {menu.map((curr, id) => id < 3 && (
                    <HeaderItem name={""} Icon={curr.Icon} key={id}/>
                ))}
            </div>
            <div className={"lg:hidden"} onClick={handleClick}>
                <HeaderItem name={""} Icon={HiDotsVertical} />
                {toggle && (
                    <div className={"absolute top-25 rounded p-4 gap-6 border-gray-700 bg-[#121212] z-2"}>
                        {menu.map((curr, id) => id > 2 && (
                            <HeaderItem name={curr.name} Icon={curr.Icon} key={id}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
        <img src={user} alt={"user image"} className={"w-[36px] md:w-[48px] rounded-full"}/>
    </div>
}

export default Header;