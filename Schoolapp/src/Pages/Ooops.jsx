import { useLocation, useNavigate } from "react-router-dom";


export default function DidNotLoad() {
    const { state } = useLocation();
    const navigate = useNavigate();

    function HandleError() {
        localStorage.removeItem("sdhome:menu")
        navigate(-1);
    }
    const message =
        state?.message ??
        "API did not return data. Please check your internet connection or contact support if the problem persists.";

    return (
        <div className="h-screen w-screen flex-col flex justify-center items-center gap-4 text-3xl">
            <p>Oops, something went wrong. Please try again later.</p>
            <p className="text-xl max-w-2xl text-center">{message}</p>
            <button
                className="mt-4 px-6 py-2 rounded-[15px] bg-deep-blue text-98-white font-bold hover:cursor-pointer"
                onClick={() => HandleError()}
            >
                Retry
            </button>
        </div>
    );
}