type TextProp = {
    type?: string;
    content: string;
    className?: string;
};

function Text({ type, content, className }: TextProp) {
    if (type === "para")
        return <p className={`text-2xl font-medium ${className}`}>{content}</p>;
    else if (type === "pre")
        return <pre className={`font-bold ${className}`}>{content}</pre>;
    // return <p>{content}</p>;
}

export default Text;
