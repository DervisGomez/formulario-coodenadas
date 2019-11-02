import { useState, useEffect } from 'react'

const UseFetch = (url) => {
	const [ data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState(null)

    useEffect(() => {
        const fetchResourse = async () => {
            try{
                let res = await fetch(url)
                let data = await res.json()
                setData(data)
                setLoading(false)
            } catch (err){
                setErr(err)
                setLoading(false)
            }
        }
        fetchResourse()
    },[url])

    return { data, loading, err }
}

export default UseFetch