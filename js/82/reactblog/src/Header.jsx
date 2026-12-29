import React from 'react'
import { Link } from 'react-router'

export default function Header() {
    return (
        <header className="blog-header">

            <Link to="/">
                <h1>
                    <span className="icon-laptop"></span>
                    PCS Blog
                </h1>
            </Link>
            <p className="tag-line">"Insights from the people behind the business."</p>
        </header>
    )
}
