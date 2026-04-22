
import Link from "next/link";
const BlogPage = () => {
    const blogs = [
        {
            id: 1,
            title: "Getting Started with React",
            author: "John Doe",
            date: "2026-04-01",
            category: "Web Development",
            description: "Learn the basics of React, components, props, and state to build modern web apps.",
            image: "https://i.ibb.co/ReactBlog1.jpg"
        },
        {
            id: 2,
            title: "Mastering JavaScript ES6",
            author: "Jane Smith",
            date: "2026-04-05",
            category: "JavaScript",
            description: "Understand ES6 features like arrow functions, destructuring, and modules.",
            image: "https://i.ibb.co/JSBlog2.jpg"
        },
        {
            id: 3,
            title: "Tailwind CSS for Beginners",
            author: "Alex Johnson",
            date: "2026-04-10",
            category: "CSS",
            description: "Build beautiful UI faster using utility-first Tailwind CSS framework.",
            image: "https://i.ibb.co/TailwindBlog3.jpg"
        },
        {
            id: 4,
            title: "How to Fetch API Data in React",
            author: "Emily Davis",
            date: "2026-04-15",
            category: "React",
            description: "Learn how to fetch and display API data using useEffect and fetch/axios.",
            image: "https://i.ibb.co/APIBlog4.jpg"
        }
    ];
    return (
        <div>
            <h2 className="underline text-3xl mt-3 mb-5 font-bold flex items-center justify-center">blog page</h2>
            <div className="grid grid-cols-3 gap-2">
                {
                    blogs.map((blog, index) => {
                        return <div key={index} className="py-5 px-20 border border-amber-300 rounded-2xl space-y-3">

                            <h2 className="fobt-bold text-2xl">{blog.name}</h2>
                            <p className="font-semibold">{blog.title}</p>
                            <p className="text-[10px]">{blog.author}</p>
                            <p className="text-gray-400">{blog.date}</p>
                            <p className="text-green-300">{blog.category}</p>
                            <p className="font-semibold">{blog.description}</p>
                            <Link className="py-2 px-3 bg-white text-black rounded-br-sm" href={`/blogs/${blog.id}`}>Show Details</Link>
                        </div>
                    })
                }
            </div>
        </div>
    )
}

export default BlogPage
