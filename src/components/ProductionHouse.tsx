import disney from "../assets/images/disney.png";
import marvel from "../assets/images/marvel.png";
import nationalG from "../assets/images/nationalG.png";
import pixar from "../assets/images/pixar.png";
import starwar from "../assets/images/starwar.png";

import disneyV from "../assets/videos/disney.mp4";
import marvelV from "../assets/videos/marvel.mp4";
import nationalGVid from "../assets/videos/national-geographic.mp4";
import pixarV from "../assets/videos/pixar.mp4";
import starwarVid from "../assets/videos/star-wars.mp4";

import ProductionHouseItem from "./ProductionHouseItem.tsx";

type productionHouseItemType = {
    name: string;
    imageSrc: string;
    videoSrc: string;
}

function ProductionHouse() {
    const productionHouseItems: productionHouseItemType[] = [
        {
            name: "disney",
            imageSrc: disney,
            videoSrc: disneyV
        },
        {
            name: "marvel",
            imageSrc: marvel,
            videoSrc: marvelV
        },
        {
            name: "pixar",
            imageSrc: pixar,
            videoSrc: pixarV
        },
        {
            name: "nationalG",
            imageSrc: nationalG,
            videoSrc: nationalGVid
        },
        {
            name: "starwars",
            imageSrc: starwar,
            videoSrc: starwarVid
        }
    ];

    return <div className={"flex md:px-18 px-16 gap-2 md:gap-4 mt-12"}>
        {productionHouseItems.map((item, ind) => (
            <ProductionHouseItem imageSrc={item.imageSrc} videoSrc={item.videoSrc} name={item.name} key={ind}/>
        ))}
    </div>
}

export default ProductionHouse;