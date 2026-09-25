import { useState } from "react";
import {getArtist, getSong} from "../api/apiClient"
import * as Spinners from "react-spinners"
import '../main.css'
import pic from '../pics/profilePic.jpeg'
import { SongArr } from "./songModel";
import { ArtistArr } from "./artistModel";

export function SearchPage(){
    const [searchStr, setSearch] = useState('');
      const [searchArr, setArr] = useState([]);
      const [error, setErr] = useState('')
      const [pageNum, setPage] = useState(0);
      const [loading, setLoading] = useState(false);
      const [searchType,setType] = useState('song')
    
      //Need to handle type from html
      const handleSong = async () => {
        try {
          setLoading(true);
          setPage(0);
          let data;
          if(searchType === "song"){
            data = await getSong(searchStr, 0);
          }
          else if(searchType === "artist"){
            data = await getArtist(searchStr, 0)
          }
          setArr(data);
          setLoading(false);
        } catch (err) {
          console.error(err.message);
          setErr('ERROR: ' + err.message);
        }
      };
    
      const handlePage = async (pageTurn) => {
          let newNum = 0
          if(pageTurn){newNum = pageNum + 1;}
          else if (!pageTurn && pageNum >= 1){newNum = pageNum - 1;}
          setPage(newNum);
        try{
          let data;
          if(searchType === "song"){
            data = await getSong(searchStr, newNum);
          }
          else if(searchType === "artist"){
            data = await getArtist(searchStr, newNum)
          }
          setArr(data);
        }catch(err){
          console.log(err.message);
        };
      }
      
    
      return (
        <div className="App">
          <header className="App-header">
            <div>
              <text>
                Rekord
              </text>
              <div
                className="profilePicWrapper"
              >
                <img className="profilePic" src={pic} alt="Profile" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, width: '90vw' }}>
              <select value={searchType} 
                onChange={(e)=>{setType(e.target.value)}}>
                  <option value={"song"}>Song</option>
                  <option value={"artist"}>Artist</option>
                </select>
              <input
                className="searchBar"
                value={searchStr}
                placeholder="Search a song..."
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSong()}
              />
              <button type="button" 
              onClick={() => { 
                handleSong(); 
              }}>Search 🔎</button>
            </div>
                {loading ? 
                <div>
                  <Spinners.BounceLoader
                    color="#707ba6" size={60}
                    padding={20} 
                  />
                </div>
                :
                searchType === 'song' ? (
            <SongArr searchArr={searchArr}/>) :
            (<ArtistArr searchArr={searchArr}/>)
          }
            <div style={{paddingBottom: 30}}>
              <button onClick={() => handlePage(false)} disabled={pageNum === 0}>Back</button>
              <text style={{padding: 5}}>{pageNum}</text>
              <button onClick={() => handlePage(true)}>Next</button>
            </div>
          </header>
        </div>
      );
}