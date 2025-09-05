const api_key: string = "6dbe78a9562838a399fb2651e7b59899";

const globalApi: string = "https://api.themoviedb.org/3";

const getTrendingLink = () => {
    return globalApi + "/trending/all/day?api_key=" + api_key;
};

const globalApiByGenreId: string = "https://api.themoviedb.org/3/discover/movie";

const getMoviesById = (id: number): string => {
    return globalApiByGenreId + "?api_key=" + api_key + "&with_genres=" + id;
};

export {getTrendingLink, getMoviesById};
