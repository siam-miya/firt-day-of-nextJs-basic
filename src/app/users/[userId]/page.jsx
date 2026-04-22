

const UserDetailsPage = async({params}) => {
    const {userId} = await params
    console.log(userId)
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const user = await res.json()
    console.log(user)
  return (
    <div>
     <div>
       <h2>{user.name}</h2>
       <p>{user.phone}</p>
       <p>{user.website}</p>
     </div>
    </div>
  )
}

export default UserDetailsPage
