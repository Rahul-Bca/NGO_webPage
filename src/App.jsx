import './App.css'
import NGO_Navbar from './navbar'
import HomeCarousel from './HomeCarousel'
import WhatsAppIcon from './WhatsAppIcon'
import Our_mission from './our_mission'
import OurVision from './OurVision'
import AboutChildren from './AboutChildren'
import OurImpact from './OurImpact'
import StoriesImpact from './StoriesImpact'
import Footer from './Footer'
import DonatePage from './DonatePage'
import NextKnow from './NextKnow'

function App() {
  return (
    <>
      <NGO_Navbar />
      
      <WhatsAppIcon />

      {/* Sections with IDs */}
      <div id="home"><HomeCarousel /></div>
      <NextKnow/>
      <div id="mission"><Our_mission /></div>
      <div id="vision"><OurVision /></div>
      <div id="about-children"><AboutChildren /></div>
      <div id="impact"><OurImpact /></div>
      <div id="stories"><StoriesImpact /></div>
      <div id="donate"><DonatePage /></div>
      <div id="footer"><Footer /></div>
    </>
  );
}

export default App;
