import { useEffect, useState } from "react"
const API_KEY = import.meta.env.VITE_APP_API_KEY

const CoinInfo = ({ image, name, symbol }) => {
    const [price, setPrice] = useState(null)
    useEffect(() => {
    const getCoinPrice = async () =>{
        const rep = await fetch(`https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=`+API_KEY)
        const json = await rep.json()
        setPrice(json.USD)

    }
    getCoinPrice().catch(console.error)
}, [symbol])
    return (
        <div>            
            <li className="main-list" key = {symbol}><img src={`https://www.cryptocompare.com${image}`} alt = {`Small icon for ${name}`} />
            {name}
            {price && price.USD ? ( // rendering only if API call actually returned us data
            
            `$${price.USD} USD`) : 
            null
            }
            
            </li>
            
        </div>
    )
}

export default CoinInfo
    