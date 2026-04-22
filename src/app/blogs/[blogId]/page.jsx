import Link from "next/link";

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
const BlogDetailsPage = async ({ params }) => {
    const { blogId } = await params
    const blog = blogs.find((blog) => blog.id === parseInt(blogId))
    console.log("heloooooooo", blog)
    return (
        <div>
            <h2 className="font-bold text-2xl flex items-center justify-center mt-2 mb-4"> blog details</h2>
            <div className="mb-2">
                {
                    blog ? <div className="border border-amber-300 rounded-2xl px-10 py-5 space-y-3">
                        <h1 className="font-bold text-2xl">{blog.name}</h1>
                        <h2>{blog.title}</h2>
                        <p>{blog.description}</p>
                        <p className="text-[10px]">{blog.author}</p>
                        <p className="text-gray-400">{blog.date}</p>
                        <p className="text-green-300">{blog.category}</p>
                        <Link className="py-2 px-3 bg-white text-black rounded-br-sm" href={"/blogs"}>Back to Blogs</Link>
                    </div> : <div>
                        <h2 className="min-h-[70vh] bg-blue-800 text-3xl text-white flex items-center justify-center">stoke out</h2>
                    </div>
                }

            </div>
        </div>
    )
}

export default BlogDetailsPage




