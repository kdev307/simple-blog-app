interface LabelsProps {
    text: string;
    htmlFor: string;
}

function Labels({ text, htmlFor }: LabelsProps) {
    return <label htmlFor={htmlFor}>{text}</label>;
}

export default Labels;
