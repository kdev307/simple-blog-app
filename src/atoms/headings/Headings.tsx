type HeadingProp = {
    type?: string;
    content: string;
    classname: string;
};

function Headings({ type, content, classname }: HeadingProp) {
    if (type === "h1") return <h1 className={`${classname}`}>{content}</h1>;
    else if (type === "h2")
        return <h2 className={`${classname}`}>{content}</h2>;
    else if (type === "h3")
        return <h3 className={`${classname}`}>{content}</h3>;
    else if (type === "h4")
        return <h4 className={`${classname}`}>{content}</h4>;
    else if (type === "h5")
        return <h5 className={`${classname}`}>{content}</h5>;
    if (type === "h6") return <h6 className={`${classname}`}>{content}</h6>;
}

export default Headings;
