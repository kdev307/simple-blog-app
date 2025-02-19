type TextProp = {
    type?: string;
    content: string;
};

function Text(props: TextProp) {
    if (props.type === "para") return <p>{props.content}</p>;
    else if (props.type === "pre") return <pre>{props.content}</pre>;
    // return <p>{props.content}</p>;
}

export default Text;
