import { FiCheckSquare } from "react-icons/fi";


const Header = () => {
  return (
    <header className="bg-white shadow-lg mb-4">
        <div className="flex justify-between items-center py-4 px-8 md:px-32">
            <div className="flex items-center justify-between">
                <div className="bg-blue-600 p-2 rounded-lg text-xl text-white">
                    <FiCheckSquare className=""/>
                </div>
                <h1 className="ml-4 text-2xl font-medium md:text-3xl lg:text-4xl">My Todos</h1>
            </div>
            <span className="text-xs font-medium md:text-lg text-gray-400">Stay organized, stay productive</span>
        </div>

    </header>
  )
}

export default Header
