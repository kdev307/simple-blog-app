type TextProp = {
    type?: string;
    content: string;
};

function Text(props: TextProp) {
    if (props.type === "heading") return <h1>{props.content}</h1>;
    return <p>{props.content}</p>;
}

export default Text;
