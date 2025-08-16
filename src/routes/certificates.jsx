import { createFileRoute } from '@tanstack/react-router'
import Navbar from '../components/Navbar'
import Certificates from '../components/Certificates'
import Footer from '../components/Footer';
import Certify from '../components/Certify';
export const Route = createFileRoute('/certificates')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <Navbar/>
    <br/><div className='mt-10'> 
    <Certificates/>
    </div> <br/> 
    <Certify/>
        <div className='mt-[385px]'><Footer/></div>
  </div>
}
