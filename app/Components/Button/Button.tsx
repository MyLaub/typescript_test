import {ButtonProps} from "./Button.typed"

export const Button = ({text, type}: ButtonProps) => {
    return(
        <button
        type = {type}
        className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-300 hover:text-black">
        {text}
        </button>
    )
}

