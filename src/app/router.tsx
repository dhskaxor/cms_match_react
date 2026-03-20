import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../contexts/AuthContext'
import { RequireAuth } from '../components/auth/RequireAuth'
import { MainLayout } from '../layouts/MainLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { HomePage } from '../pages/HomePage'
import { HelpPage } from '../pages/HelpPage'
import { ErrorPage } from '../pages/ErrorPage'
import { StaticPage } from '../pages/page/StaticPage'
import { BoardListPage } from '../pages/board/BoardListPage'
import { PostDetailPage } from '../pages/board/PostDetailPage'
import { PostFormPage } from '../pages/board/PostFormPage'
import { LoginPage } from '../pages/auth/LoginPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { MyPage } from '../pages/user/MyPage'
import { ContactPage } from '../pages/ContactPage'
import { RentalCalendarPage } from '../pages/rental/RentalCalendarPage'
import { RentalReservePage } from '../pages/rental/RentalReservePage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
})

/**
 * 라우트: CMS와 동일한 /site 경로 사용
 * / -> /site 리다이렉트
 */
const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/site" replace /> },
  {
    path: '/site',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'help', element: <HelpPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'rental', element: <RentalCalendarPage /> },
      { path: 'rental/reserve', element: <RentalReservePage /> },
      { path: 'page/:pageCode', element: <StaticPage /> },
      { path: 'board/:boardId', element: <BoardListPage /> },
      { path: 'board/:boardId/post/:postId', element: <PostDetailPage /> },
      { path: 'board/:boardId/write', element: <PostFormPage /> },
      { path: 'board/:boardId/post/:postId/edit', element: <PostFormPage /> },
      { path: 'me', element: <RequireAuth><MyPage /></RequireAuth> },
    ],
  },
  {
    path: '/site/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
  { path: '/site/login', element: <Navigate to="/site/auth/login" replace /> },
  { path: '/site/register', element: <Navigate to="/site/auth/register" replace /> },
  { path: '*', element: <ErrorPage /> },
])

export function AppRouter() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  )
}
