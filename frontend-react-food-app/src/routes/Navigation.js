import React, { useContext, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import UserContext from "../users/UserContext";

export default function Navigation({ logout }) {
  const { currentUser } = useContext(UserContext);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <header>
      <nav className="shell mast" onClick={e => {
        if (e.target.closest("a")) setOpen(false);
      }}>
        <Link to="/" className="brand">
          <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 19a6 6 0 1 1 2-12 8 8 0 0 1 14 0 6 6 0 1 1 2 12v9H7zM7 23h18M16 20v-6m-5 1 1 5m9-5-1 5"/>
          </svg>Best Chef
        </Link>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <div id="links" className={open ? "expanded" : ""}>
          <NavLink exact to="/">Home</NavLink>
          <NavLink to="/home">Recipes</NavLink>
          <NavLink to="/random">Surprise me</NavLink>
          {currentUser && <>
            <NavLink exact to="/meals">Posts</NavLink>
            <NavLink to="/meals/add">Add meal</NavLink>
            <NavLink to="/ingredients/0">Ingredients</NavLink>
            <NavLink to="/categories">Categories</NavLink>
          </>}
          {pathname !== "/" && <Link to="/#search" aria-label="Search recipes"><SearchIcon /></Link>}
          <div className="account">
            {currentUser ? <Link to="/" onClick={logout}>Log out {currentUser.first_name || currentUser.username}</Link> : <>
              <NavLink to="/guestlogin">Guest login</NavLink>
              <NavLink to="/login">Log in</NavLink>
              <Link className="btn btn-primary" to="/signup">Sign up</Link>
            </>}
          </div>
        </div>
      </nav>
    </header>
  );
}

export function SearchIcon() {
  return <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>;
}
