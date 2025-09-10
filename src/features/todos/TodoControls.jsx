import { useSelector, useDispatch } from "react-redux"
import { setFilter, setSearch, clearCompleted, selectFilter, selectSearch } from "./todoSlice"
import { FiList, FiLoader, FiCheckCircle, FiTrash2 } from "react-icons/fi";
import { useState } from "react";

const TodoControls = () => {
    const dispatch = useDispatch()
    const filter = useSelector(selectFilter)
    const search = useSelector(selectSearch)

    const [clickClear, setClickClear] = useState(false)

    return (
        <div className="p-8 pb-4 bg-white shadow-lg border-2 border-gray-200 rounded-xl">
            <div className="flex gap-4 flex-col md:flex-row md:justify-between mb-4">
                <div className="flex gap-4 items-center">
                    {[["All", FiList], ["In Progress", FiLoader], ["Completed", FiCheckCircle]].map(([label, Icon]) => (
                        <button
                            key={label}
                            onClick={() => dispatch(setFilter(label))}
                            className="cursor-pointer"
                            >
                            <div className={`flex items-center gap-2 py-1 px-3 rounded-lg font-medium transition ${filter === label ? "text-white bg-blue-600 hover:bg-blue-700" : "text-gray-900 bg-gray-200 hover:bg-gray-300"}`}>
                                <Icon />
                                {label}
                            </div>
                        </button>
                    ))}
                </div>
                <input 
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => dispatch(setSearch(e.target.value))}
                    className="outline-none bg-white border border-gray-200 rounded-lg py-2 px-4 text-lg focus:ring-2 focus:ring-blue-600 transition-all duration-300"
                    />
            </div>
            <div className="pt-4 pb-2 flex justify-end border-t border-gray-200">
                <button onClick={() => setClickClear(true)} className="flex items-center justify-between gap-2 py-2 px-3 bg-red-600 rounded-xl text-white font-bold cursor-pointer">
                    <FiTrash2 />
                    Clear Completed Tasks
                </button>
            </div>

            {clickClear && (
                <div 
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setClickClear(false)}
                >
                    <div className="bg-white relative rounded-xl p-8">
                        <h4 className="text-xl font-medium mb-6">Should all completed tasks be deleted?</h4>
                        <div className="flex flex-row-reverse items-center justify-center gap-6">
                            <button
                                onClick={() => {
                                    dispatch(clearCompleted())
                                    setClickClear(false)
                                }}
                                className="py-2 px-5 bg-red-600 rounded-xl text-white text-xl hover:bg-red-700 cursor-pointer transition"
                            >
                                Yes
                            </button>
                            <button
                                onClick={() => setClickClear(false)}
                                className="py-2 px-5 bg-gray-300 rounded-xl text-black text-xl hover:bg-gray-400 cursor-pointer transition" 
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>

    )
}

export default TodoControls
