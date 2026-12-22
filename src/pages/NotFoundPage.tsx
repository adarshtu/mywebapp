import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'

export default function NotFoundPage() {
  return (
    <AuthLayout title="Lost in the backwaters?" subtitle="We could not find that page.">
      <Link
        to="/"
        className="block w-full rounded-full bg-clay-500 px-6 py-3 text-center text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-clay-400"
      >
        Back to home
      </Link>
    </AuthLayout>
  )
}