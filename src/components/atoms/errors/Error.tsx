import Text from "../text/Text";

interface Errors {
    error: string;
}

function Error({ error }: Errors) {
    return (
        <Text type="para" content={error} className={`text-red-500 text-2xl`} />
    );
}

export default Error;
