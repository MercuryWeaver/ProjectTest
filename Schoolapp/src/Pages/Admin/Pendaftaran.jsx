
export default function Pendaftaran({data, loading, error}) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {props.error.message}</p>;
    if (!data) return <Navigate to="/Ooops" replace />;
    console.log(data);
    return <Content data={data} />;
}

function Content({ data }) {
    return (<div>

    </div>
    )
}