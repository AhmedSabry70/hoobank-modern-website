
import { Billing, Business, CardDeal, CAT, Footer, Hero, Navbar, Stats, Testimonials } from "./components"
import Clients from "./components/Clients"

function App() {

  return (
    <div className="bg-primary w-full overflow-clip">
     <div className="paddingX flexCenter">
      <div className="boxWidth">
        <Navbar />
      </div>

     </div>

     <div className="bg-primary flexStart">
      <div className="boxWidth">
        <Hero />
      </div>

     </div>

     <div className="paddingX flexStart">
      <div className="boxWidth">
        <Stats  />
        <Business />
        <Billing />
        <CardDeal  />
        <Testimonials  />
        <Clients  />
        <CAT  />
        <Footer />

      </div>

     </div>
    </div>
  )
}

export default App
