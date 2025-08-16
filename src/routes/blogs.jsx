import { createFileRoute } from '@tanstack/react-router'
import Blog from '../components/Blog'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
export const Route = createFileRoute('/blogs')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <Navbar/>
    <br/>
    <Blog/>
    <Footer/>
  </div>
}
