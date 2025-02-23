type TextProp = {
    type?: string;
    content: string;
};

function Text(props: TextProp) {
    if (props.type === "para")
        return <p className="text-2xl font-medium">{props.content}</p>;
    else if (props.type === "pre")
        return <pre className="text-xl font-bold">{props.content}</pre>;
    // return <p>{props.content}</p>;
}

export default Text;
