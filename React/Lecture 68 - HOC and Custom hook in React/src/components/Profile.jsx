import WithAuth from "../utils/withAuth"

function Profile({name, role}) {
  return (
    <div>Profile Page
        <p>Name : {name}</p>
        <p>role : {role}</p>

    </div>
  )
}

export const AuthProfile = WithAuth(Profile)