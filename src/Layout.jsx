import React from 'react'
import { NavLink } from 'react-router-dom'

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({isActive}) =>
      `px-3 py-2 rounded-lg text-sm font-medium transition ${
        isActive ? 'bg-blue-600 text-white' : 'hover:bg-blue-100 text-gray-700'
      }`
    }
  >
    {children}
  </NavLink>
)

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow p-4 flex gap-3">
        <NavItem to="/Home">Home</NavItem>
        <NavItem to="/Placements">Placements</NavItem>
        <NavItem to="/Admissions">Admissions</NavItem>
        <NavItem to="/CampusMap">Campus Map</NavItem>
        <NavItem to="/Knowledge">Knowledge</NavItem>
        <NavItem to="/Staff">Staff</NavItem>
        <NavItem to="/Gallery">Gallery</NavItem>
        <NavItem to="/Feedback">Feedback</NavItem>
      </header>
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
      <footer className="bg-white shadow p-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} HKBK College (Demo Kiosk)
      </footer>
    </div>
  )
}
