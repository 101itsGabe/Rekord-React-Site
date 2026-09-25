
export async function getSong(query, pageNum){
    const baseURL = "https://musicbrainz.org/ws/2/";
    const offset = pageNum * 10;
    //const url = `https://musicbrainz.org/ws/2/recording?query=${encodeURIComponent(req.params.query)}&limit=${limit}&offset=${offset}&fmt=json`;

    const url = baseURL + `recording?query=${encodeURIComponent(query)}&limit=10&offset=${offset}&fmt=json`;
    const mbRes = await fetch(url,{
        headers: {"User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)"},
    });
    if(!mbRes.ok){
        throw new Error(`MusicBrainz ${mbRes.status}: ${mbRes.text()}`)
    }
    const data = await mbRes.json();
    if(data.recordings.length <= 0 || !data.recordings){
        console.log("Nothing came up")
    }
    return data;
}

export async function getArtist(query, pageNum){
    const baseURL = "https://musicbrainz.org/ws/2/";
    const offset = pageNum * 10;
    const url = baseURL + `artist?query=${encodeURIComponent(query)}&limit=10&offset=${offset}&fmt=json`;
    const mbRes = await fetch(url,{
        headers: {"User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)"},
    });
    if(!mbRes.ok){
        throw new Error(`MusicBrainz ${mbRes.status}: ${mbRes.text()}`)
    }
    const data = await mbRes.json();
    return data;
}