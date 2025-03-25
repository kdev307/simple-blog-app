import Buttons from "./Buttons";

interface GoogleSignInButtonProps {
    onClick: () => void;
}

function GoogleSignInButton({ onClick }: GoogleSignInButtonProps) {
    return (
        <div className="flex justify-center items-center">
            <Buttons
                className="flex items-center justify-center px-6 py-3 border-none bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700"
                content="Continue with Google"
                onClick={onClick}
            />
        </div>
    );
}

export default GoogleSignInButton;
