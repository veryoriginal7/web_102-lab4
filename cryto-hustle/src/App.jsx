import { useState } from 'react'
import { useEffect } from 'react'
import CoinInfo from "./Components/CoinInfo"
import './App.css'
const API_KEY = import.meta.env.VITE_APP_API_KEY
function App() {
  const [list, setList] = useState(null)
  const [filteredResults, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState("")
  const searchItems = searchValue => {
  setSearchInput(searchValue)
  if (searchValue !== "") {
    const filteredData = list.Data.filter((item) => 
      Object.values(item.CoinInfo)
        .join("")
        .toLowerCase()
        .includes(searchValue.toLowerCase())
    )
    setFilteredResults(filteredData)
  } else {
    setFilteredResults(list.Data)
  }
}
  useEffect(()=>{
    const fetchAllCoinData = async () =>{
      const rep = await fetch("https://min-api.cryptocompare.com/data/top/totaltoptiervol?limit=10&assetClass=ALL&tsym=usd&api_key="+API_KEY)
      const json = await rep.json()
      setList(json)
      }
    fetchAllCoinData().catch(console.error)
  },[])
  return (
    <div className="whole-page">
      <h1>My Crypto List</h1>
      <input
        type="text"
        placeholder="Search..."
        onChange={(inputString) => searchItems(inputString.target.value)}
      />
      {searchInput.length > 0
  ? // what happens if we have search input? what list do we use to display coins?     
        <ul>
        {list?.Data.map(data => data.CoinInfo).filter(coinData => coinData.Algorithm !== "N/A" && coinData.ProofType !== "N/A" && (coinData.FullName.toLowerCase().includes(searchInput.toLowerCase())|| coinData.Name.toLowerCase().includes(searchInput.toLowerCase()))).map(coinData => (<CoinInfo
  image={coinData.ImageUrl}
  name={coinData.FullName}
  symbol={coinData.Name}
/>))}
      </ul> 
    
  : // what happens if we don't have search input? what list do we use to display coins?   
  <ul>
        {list?.Data.map(data => data.CoinInfo).filter(coinData => coinData.Algorithm !== "N/A" && coinData.ProofType !== "N/A").map(coinData => (<CoinInfo
  image={coinData.ImageUrl}
  name={coinData.FullName}
  symbol={coinData.Name}
/>))}
      </ul>         
}
      
    </div>
  )
}

export default App
