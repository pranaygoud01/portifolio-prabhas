import { createFileRoute } from '@tanstack/react-router'
import Navbar from "../components/Navbar"
import Projects from "../components/Projects"
import Footer from '../components/Footer'
export const Route = createFileRoute('/projects')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><Navbar/>
  <br/>
     <div className='mb-[164px]'><Projects/></div>  
       <br/>
       <Footer />
       </div>
 
}