import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

import {useState, useEffect} from "react";
import {getTrendingLink} from "../services/GlobalApi.tsx";
const IMAGE_BASE_URL: string = "https://image.tmdb.org/t/p/w500/";
import type {apiDataType} from "../types/GlobalTypes.tsx";


function Slider(){
    const [data, setData] = useState<apiDataType[]>([]);
    const [loading, setLoading] = useState(false);
    const trendingUrl = getTrendingLink();

    useEffect(()=>{
        setLoading(true);
        (async ()=>  {
            const res = await fetch(trendingUrl);
            const val = await res.json();
            // console.log(val.results);
            setData(val.results);
            setLoading(false);
        })();
    }, [trendingUrl]);

    if(loading){
        //replace this loading with maybe some shadcn spinner component or something
        return <div>
            Loading...
        </div>
    }

    return <div className={"px-18"}>
        <Carousel>
            <CarouselContent>
                {data.map((curr, ind) => (
                    <CarouselItem key={ind} className={"flex w-full px-16 py-4"}>
                        <img src={IMAGE_BASE_URL + curr.backdrop_path} alt={"image"} className={"min-w-full  md:h-[310px] object-cover\n" +
                            "            object-left-top mr-5 rounded-md hover:border-[4px]\n" +
                            "            border-gray-400 transition-all duration-150 ease-in"}/>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className={"cursor-pointer"}/>
            <CarouselNext className={"cursor-pointer"}/>
        </Carousel>
    </div>
}

export default Slider;