interface ButtonContent {
    className?: string;
    children: React.ReactNode;
}

export default function Button({ className, children }: ButtonContent) {
    return (
        <button className={className}>{children}</button>
    )
}