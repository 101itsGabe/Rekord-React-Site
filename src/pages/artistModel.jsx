export function ArtistArr({searchArr}){
    <ul>
        {searchArr.map(obj => {
            <li key={obj.id}>
                <div style={{ padding: 8}}>
                    <text>{obj.name}</text>
                </div>
            </li>
        })}
    </ul>
}