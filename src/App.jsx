import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import Placements from './pages/Placements'
import Admissions from './pages/Admissions'
import CampusMap from './pages/CampusMap'
import Knowledge from './pages/Knowledge'
import Staff from './pages/Staff'
import Gallery from './pages/Gallery'
import Feedback from './pages/Feedback'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/Home" replace />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Placements" element={<Placements />} />
        <Route path="/Admissions" element={<Admissions />} />
        <Route path="/CampusMap" element={<CampusMap />} />
        <Route path="/Knowledge" element={<Knowledge />} />
        <Route path="/Staff" element={<Staff />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/Feedback" element={<Feedback />} />
      </Routes>
    </Layout>
  )
}
