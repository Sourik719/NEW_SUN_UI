import { useState, forwardRef } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"

const Input = forwardRef(({ label, onChange, hidden = false }, ref) => {
    const [isShowed, setIsShowed] = useState(false)
    const toggleHandler = () => setIsShowed(isShowed => !isShowed)
    const fieldChangeHandler = e => {
        onChange(label.toLowerCase(), e.target.value.trim())
    }
    const inputId = `login-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

    return (<div className="mb-4 w-full px-2 sm:px-5">
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-slate-700">{label === 'Email' ? 'Email address' : label}</label>
        <div className="relative flex w-full items-center">
            <input
                id={inputId}
                ref={ref}
                onChange={fieldChangeHandler}
                name={label}
                placeholder={label === 'Email' ? 'you@example.com' : 'Enter your password'}
                type={hidden && !isShowed ? "password" : (label === 'Email' ? 'email' : 'text')}
                autoComplete={label === 'Email' ? 'email' : 'current-password'}
                required
                className={`h-12 w-full rounded-md border border-stone-300 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 ${hidden ? 'pr-12' : 'pr-3'}`}
            />
            {hidden &&
                <button type="button" className="absolute right-2 rounded p-2 text-slate-500 hover:bg-stone-100" onClick={toggleHandler} aria-label={isShowed ? 'Hide password' : 'Show password'}>
                    {isShowed ? <FaEye /> : <FaEyeSlash />}
                </button>
            }
        </div>
    </div>)
})

export default Input
