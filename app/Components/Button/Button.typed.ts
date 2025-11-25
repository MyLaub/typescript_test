type Variant = "submit" |"button";

export interface ButtonProps extends React.HTMLProps<HTMLButtonElement> {
    text: string,
    type: Variant
}





