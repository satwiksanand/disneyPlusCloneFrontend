import {getMoviesById} from "../services/GlobalApi.tsx";
import {useEffect, useState} from "react";
import type {apiDataType} from "../types/GlobalTypes.tsx";
import MovieCard from "./MovieCard.tsx";

type MovieListPropType = {
    name: string;
    id: number;
    horizontal: number;
}

function MovieList({name, id, horizontal}: MovieListPropType) {
    const movieListUrl = getMoviesById(id);
    console.log(movieListUrl);
    const [movie, setMovie] = useState<apiDataType[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        (async () => {
            const res = await fetch(movieListUrl);
            const data = await res.json();
            // console.log(data.results);
            setMovie(data.results);
            setLoading(false);
        })();
    }, [movieListUrl]);

    if (loading) {
        return <p>Loading...</p>;
    }

    return <div>
        <h2 className={"text-3xl text-white font-semibold md:mb-8 mb-6"}>{name}</h2>
        <div className={"overflow-x-auto"}>
            <div className={"flex text-white w-max gap-4 p-4 md:p-6"}>
                {movie.map((item, ind) => (
                    <MovieCard key={ind} movie={item} horizontal={horizontal}/>
                ))}
            </div>
        </div>
    </div>
}

export default MovieList;