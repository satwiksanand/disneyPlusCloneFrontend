import {movieId} from "../constants/GlobalConstant.tsx";
import MovieList from "./MovieList";

function GenreMovieList() {
    return <div className={"md:px-18 px-16 py-8 md:py-12"}>
        {movieId.map((item, ind) => (
            <MovieList name={item.name} id={item.id} key={ind} horizontal={ind}/>
        ))}
    </div>
}

export default GenreMovieList;