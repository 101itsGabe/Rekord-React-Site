//backend aparently

export async function getShows(query) {
  const response = await fetch(
    `https://api.themoviedb.org/3/search/tv?query=${query}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}`,
        accept: 'application/json'
      }
    }
  );
  const data = await response.json();
  return data;
}

export async function getStartupShows(){
  const response  = await fetch(
    `https://api.themoviedb.org/3/trending/tv/popular`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}`,
        accept: 'application/json'
      }
    }
  );
  const data = await response.json();
  return data;
}



