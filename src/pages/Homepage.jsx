import { Link } from "react-router-dom"


const Homepage = () => {


    return (
        <div className="flex justify-between p-4 bg-gray-200">
            <div className="text-3xl font-semibold">Homepage</div>
            <div className="flex items-center gap-3">
                <Link to="/login">
                    <button className="text-xl font-medium bg-green-400 p-1.5 rounded-lg px-4 text-white">Login</button>
                </Link>

                <Link to="/register">
                    <button className="text-xl font-medium bg-blue-400 p-1.5 rounded-lg px-4 text-white">Register</button>
                </Link>

            </div>
        </div>
    )
}

export default Homepage