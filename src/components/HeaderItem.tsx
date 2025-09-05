import type { ElementType } from "react";

type headerItemProps = {
    name: string,
    Icon: ElementType,
}

function HeaderItem({name, Icon}: headerItemProps){
    return <div className={"flex items-center gap-2 text-white font-semibold text-[18px] hover:cursor-pointer hover:underline underline-offset-8 mb-2 lg:mb-0"}>
        <Icon />
        <h2>{name}</h2>
    </div>
}

export default HeaderItem;