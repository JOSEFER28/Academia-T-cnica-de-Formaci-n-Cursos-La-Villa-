import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Crea una instancia de QueryClient
const queryClient = new QueryClient()

export default function ReactQueryProvider({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}