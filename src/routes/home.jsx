import { createFileRoute } from '@tanstack/react-router'
import App from '../App'
export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><App/></div>
}
