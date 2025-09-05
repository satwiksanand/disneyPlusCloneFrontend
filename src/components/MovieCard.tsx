import type {apiDataType} from "../types/GlobalTypes.tsx";

const IMAGE_BASE_URL: string = "https://image.tmdb.org/t/p/w500/";

type movieCardType = {
    movie: apiDataType;
    horizontal: number;
}

function MovieCard({movie, horizontal}: movieCardType) {
    const what: boolean = horizontal % 3 === 0;
    const imageUrl: string | undefined = what ? movie.poster_path : movie.backdrop_path;
    return <div
        className={`rounded-lg ${what ? "lg:w-[248px]" : "lg:w-[372px]"} ${what ? "md:w-[148px]" : "md:w-[248px]"} ${what ? "w-[86px]" : "w-[148px]"} overflow-hidden border-gray-700 border-3 cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 group`}>
        <img src={IMAGE_BASE_URL + imageUrl} alt={"movie banner"}
             className={"rounded-lg object-cover group-hover:opacity-20 transition-all duration-300 ease-in-out"}/>
        <p className={"absolute bottom-[20px] text-wrap left-0 right-0 text-center text-2xl transparent invisible group-hover:visible"}>{movie.title}</p>
    </div>
}

export default MovieCard;