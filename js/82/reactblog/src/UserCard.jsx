import React, { use, useEffect } from 'react'
import { useState } from 'react'
import fetchJson from './Fetch';
import { Link} from 'react-router';
const UserUrl = 'https://jsonplaceholder.typicode.com/users'

export default function UserCard() {
    const [users, setUsers] = useState(null)
    useEffect(() => {
        async function fetchData() {
            const response = await fetchJson(UserUrl)
            if (response !== undefined) {
                setUsers(response)
            }
        }
        fetchData()
    }, [])

    return (
        !users ? <p>Loading...</p> :
            <div id="app">
                {users.map(user => (
                    <div key={user.id} className='realtive'>
                    <Link to={`/users/${user.id}`} state={{name: user.name}} className='card-link' />
                        <div className="user-card" >
                            <div className="flex-center">
                                <div className="user-intial">{user.username[0]}</div>
                                <h4 className="user-name">{user.name}</h4>
                            </div>
                            <div id="company-container" className="contact-container">
                                <span className="company">{user.company.name}</span>
                                <span className="catchPhrase">{user.company.catchPhrase}</span>

                            </div>
                            <div className="contact-container">
                                <div className="flex-center">
                                    <span className="icon-web" aria-hidden="true"></span>
                                    <a href={`https://${user.website}`} className="website card-external" >
                                        {user.website}
                                    </a>
                                </div>
                                <div className="flex-center">
                                    <span className="icon-phone" aria-hidden="true"></span>
                                    <span>{user.phone}</span>
                                </div>
                                <div className="flex-center">
                                    <span className="icon-email" aria-hidden="true"></span>
                                    <span>{user.email}</span>
                                </div>
                            </div>
                            <span className="bs">{user.company.bs}</span>
                        </div>
                    </div>
                ))}
            </div>
    )
}
