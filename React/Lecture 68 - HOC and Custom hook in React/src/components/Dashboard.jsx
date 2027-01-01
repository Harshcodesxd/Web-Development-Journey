import WithAuth from "../utils/withAuth"

export default function Dashboard() {
  return (
    <div>Auth Dashboard</div>
  )
}

export const AuthDashboard = WithAuth(Dashboard)