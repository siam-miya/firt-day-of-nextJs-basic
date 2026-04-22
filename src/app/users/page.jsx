import Link from "next/link"
export const metadata = {
  title: 'All Users',
  description: 'all the users information',
}

const page = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await res.json()
    console.log(users)
    return (
        <div>
            <h2 className='font-bold text-2xl underline flex items-center justify-center mt-2 mb-3'>users</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {
                    users.map((user) => {
                        return <div key={user.id} className="card bg-primary text-primary-content">
                            <div className="card-body">
                                <h2 className="card-title">{user.name}</h2>
                                <h2 className="font-semibold">{user.username}</h2>
                                <p className="font-semibold">{user.email}</p>
                                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                <div className="card-actions justify-end">
                                    <Link href={`users/${user.id}`} className="bg-black py-2 px-4 rounded-bl-2xl rounded-tr-2xl">
                                   Show more information
                                    </Link>
                                </div>
                            </div>
                        </div>
                    })
                }
            </div>
        </div>
    )
}
export default page
