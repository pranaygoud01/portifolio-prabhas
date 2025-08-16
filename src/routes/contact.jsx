import { createFileRoute } from '@tanstack/react-router'
import Navbar from "../components/Navbar"
import Conatctus from '../components/Conatctus';
import Footer from '../components/Footer';
export const Route = createFileRoute('/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return(
    <div>
  <Navbar/> 
  <br/>
<Conatctus/>
<Footer/>
</div>);

  
}
