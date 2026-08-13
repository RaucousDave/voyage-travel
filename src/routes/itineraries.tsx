import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/itineraries')({
  component: ItinerariesLayout,
})

function ItinerariesLayout() {
  return <Outlet />
}
