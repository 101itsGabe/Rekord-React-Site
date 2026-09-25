export function SongArr({searchArr}){
    return(
        <ul>
              {searchArr.map(obj =>
                  <li key={obj.id}>
                    <div style={{
                        padding: 8
                      }}>
                        {obj.coverUrl && (
                          <img
                            src={obj.coverUrl}
                            width={150}
                            height={150}
                            />
                        )}
                        <div>
                          <text style={{ padding: 5}}>{obj.title}</text>
                          <text>Artist: {obj.artist}</text>
                        </div>
                    </div>
                  </li>
              )}
            </ul>
    )
}