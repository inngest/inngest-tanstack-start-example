import { inngest } from '@/inngest'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

export const sendHelloEvent = createServerFn().handler(async () => {
  return inngest.send({
    name: 'demo/event.sent',
    data: { message: 'Hello from the TanStack Start Inngest example!' },
  })
})


export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  return (
    <div>
      <h3>Welcome Home!</h3>
      <button
        onClick={async () => {
          const response = await sendHelloEvent()
          console.log('Event sent response:', response)
        }}
      >
        Send Hello Event
      </button>
    </div>
  )
}
