import { useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useDispatch } from "react-redux";

const Field = ({ label, type = 'text', value, actionCreator, error, options = [] }) => {
    const dispatch = useDispatch();
    const fieldRef = useRef();
    const [isShowed, setShowed] = useState(false);
    const toggleHandler = () => setShowed(isShowed => !isShowed);
    const inputId = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const errorId = `${inputId}-error`;

    const fieldChangeHandler = e => {
        const value = e.target.value;
        dispatch(actionCreator(value))
    }

    const fieldFocusHandler = () => {
        if (type !== 'date' || !fieldRef.current) return;
        fieldRef.current.type = 'date';
        const today = new Date().toISOString();
        fieldRef.current.defaultValue = `${today.substring(0, 10)}`;
    };

    const textAreaField = (
        <textarea
            id={inputId}
            name={label}
            placeholder={label}
            onChange={fieldChangeHandler}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`min-h-28 w-full rounded-md border bg-white px-3 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 ${error ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-stone-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'}`}
        />
    );

    const selectField = (
        <select
            id={inputId}
            name={label}
            value={value}
            onChange={fieldChangeHandler}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`h-12 w-full rounded-md border bg-white px-3 text-slate-900 outline-none transition ${error ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-stone-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'}`}
        >
            <option value='' disabled>{label}</option>
            {options.map((option, i) => (
                <option key={i} value={option.value}>{option.label}</option>
            ))}
        </select>
    );

    const complexField = (
        <div className="w-full relative flex items-center mb-3">
            <input
                id={inputId}
                ref={fieldRef}
                type={type === 'password' && !isShowed ? 'password' : 'text'}
                name={label}
                placeholder={label}
                onChange={fieldChangeHandler}
                onFocus={fieldFocusHandler}
                className={`h-12 w-full rounded-md border bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 ${error ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-stone-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'}`}
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : (type === 'password' ? `${inputId}-hint` : undefined)}
            />
            {type === 'password' && (
                <button type="button" className="absolute right-2 z-10 rounded p-2 text-slate-500 hover:bg-stone-100" onClick={toggleHandler} aria-label={isShowed ? 'Hide password' : 'Show password'}>
                    {isShowed ? <FaEye /> : <FaEyeSlash />}
                </button>
            )}
        </div>
    );

    return (
        <div className="relative my-2 w-full px-2 sm:px-3 group">
            <label htmlFor={inputId} className="mb-1 ml-1 block text-sm font-semibold text-slate-700">
                    {label}
            </label>
            {type === 'textarea' ? textAreaField : type === 'select' ? selectField : complexField}
            {type === 'password' && <p id={`${inputId}-hint`} className="mt-1 ml-1 text-xs text-slate-500">Use at least 8 characters, including uppercase and lowercase letters, a number, and a special character.</p>}
            {error && (
                <p id={errorId} role="alert" className="mt-1 ml-1 text-sm font-semibold text-red-600">
                    {error}
                </p>)}
        </div>
    );
};

export default Field;
