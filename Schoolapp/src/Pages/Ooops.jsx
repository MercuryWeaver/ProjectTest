export default function DidNotLoad() {
    return(<div className="h-screen w-screen flex-col flex justify-center items-center gap-4 text-3xl">
        <p>
            Oops, something went wrong. Please try again later.
        </p>
        <p>
            API did not return data. Please check your internet connection or contact support if the problem persists.
        </p>
    </div>
    )
}