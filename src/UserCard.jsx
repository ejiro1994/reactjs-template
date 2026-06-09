import { useState, useEffect } from 'react'
export default function UserCard() {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const fetch = async () => {
            const userFetch = await fetch('https://jsonplaceholder.typicode.com/users/1')
            const userData = await userFetch.json()

        }
    })


    return <div></div>
}