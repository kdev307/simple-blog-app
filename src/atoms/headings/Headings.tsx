type HeadingProp = {
    type?: string;
    content: string;
};

function Headings(props: HeadingProp) {
    if (props.type === "h1") return <h1>{props.content}</h1>;
    else if (props.type === "h2") return <h2>{props.content}</h2>;
    else if (props.type === "h3") return <h3>{props.content}</h3>;
    else if (props.type === "h4") return <h4>{props.content}</h4>;
    else if (props.type === "h5") return <h5>{props.content}</h5>;
    if (props.type === "h6") return <h6>{props.content}</h6>;
}

export default Headings;
