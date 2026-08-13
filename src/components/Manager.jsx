import js from '@eslint/js'
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { useRef, useState, useEffect } from 'react'
const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    // const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    const getPassword=async() => {
      let req=await fetch("http://localhost:3000/")
      let passwords = await req.json()
     
            setpasswordArray(passwords)
        
    }
    

    useEffect(() => {
        getPassword()
    }, [])

    const showPassword = () => {
        if (ref.current.src.includes("eye.png")) {
            ref.current.src = "eye_closed.png"
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = "eye.png"
            passwordRef.current.type = "password"
        }
    }

    const savePassword = async () => {

        if(form.site.length >3 && form.username.length >3 &&form.password.length >3){
            //Delete the previous unedited password
            let res=await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id:form.id }) })

            const updatedArray = [...passwordArray, {...form,id:uuidv4()}];
            console.log(updatedArray)
            setpasswordArray(updatedArray);
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            // localStorage.setItem("passwords", JSON.stringify(updatedArray));
            setform({ site: "", username: "", password: "" })
        }
        else{
             toast('Error: Password not saved!');
        }

        // console.log(updatedArray);
    };

    const editPassword=(id) => {
      console.log("Editing password with id ", id)
        setform({...passwordArray.filter(i=>i.id===id)[0],id:id}) 
        setpasswordArray(passwordArray.filter(item=>item.id!==id)) 
    }
    const deletePassword=async (id) => {
        console.log("Deleting password with id ", id)
        let c = confirm("Do you really want to delete this password?")
        if(c){

            setpasswordArray(passwordArray.filter(item=>item.id!==id))
            // localStorage.setItem("passwords",JSON.stringify(passwordArray.filter(item=>item.id!==id)))
            let res=await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })
            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }

    }
    
    

    const copyText = (text) => {
        toast(' copied to Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",

        });
        navigator.clipboard.writeText(text)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
        //   console.log(form)
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"

            />
            <div className='container w-[80%] mx-auto px-40 py-16 bg-green-50'>
                <div className="font-bold">
                    <div className='flex justify-center text-4xl'>
                        <span className='text-green-700'>&lt;</span>
                        <span>Pass</span>
                        <span className='text-green-700'>OP/</span>
                        <span className='text-green-700'>&gt;</span>
                    </div>
                    <div className='flex justify-center'>Your own password Manager</div>
                </div>
                <div className='p-3'>
                    <input onChange={handleChange} value={form.site} placeholder='Enter website URL' className=' w-full border border-green-400  rounded-full px-2 py-0.5' type="text" name='site' />
                    <div className='flex gap-4 py-2'>
                        <input onChange={handleChange} value={form.username} placeholder='Enter Username' className='border border-green-400 w-1/2 rounded-full px-2' type="text" name='username' />
                        <div className="relative w-1/2">
                            <input ref={passwordRef} onChange={handleChange} value={form.password} placeholder='Enter Password' className='border border-green-400 w-full rounded-full px-2' type="password" name='password' />
                            <span className="absolute right-1 top-0.75">
                                <img onClick={showPassword} ref={ref} className='w-5 hover:cursor-pointer' src="eye.png" alt="" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className='flex justify-center items-center'>
                    <button onClick={savePassword} className=' bg-green-500 flex justify-center items-center rounded-full px-1 min-w-fit hover:cursor-pointer hover:bg-green-400 border-2 border-green-900'>
                        <img className='w-7' src="add.svg" alt="" />
                        <span className='px-1'>Add Password</span>
                    </button>
                </div>
                <div className="passwords">
                    <h1 className='font-bold text-xl'>Your passwords</h1>
                    {passwordArray.length === 0 && <div>No passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto mx-auto w-full bg-green-100 my-4">
                        <thead className='bg-green-700'>
                            <tr>
                                <th>Site</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border border-white text-center '>
                                        <div className="flex justify-center items-center">
                                            <span><a href={item.site}>{item.site}</a></span>
                                            <img src="copy.png" className='w-5 hover:cursor-pointer' onClick={() => copyText(item.site)} alt="" />
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className="flex justify-center items-center">
                                            <span>{item.username}</span>
                                            <img src="copy.png" className='w-5 hover:cursor-pointer' onClick={() => copyText(item.username)} alt="" />
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className="flex justify-center items-center">
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <img src="copy.png" className='w-5 hover:cursor-pointer' onClick={() => copyText(item.password)} alt="" />
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className="flex justify-center items-center gap-2">
                                            <img src="edit.png" alt="" className='w-5 hover:cursor-pointer' onClick={()=>editPassword(item.id)} />
                                            <img src="delete.png" alt="" className='w-5 hover:cursor-pointer' onClick={()=>deletePassword(item.id)}/>
                                        </div>
                                    </td>
                                </tr>
                            }
                            )}

                        </tbody>
                    </table>}

                </div>
            </div>
        </>
    )
}

export default Manager
