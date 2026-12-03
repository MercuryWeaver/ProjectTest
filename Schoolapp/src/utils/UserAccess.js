export async function Logout(){
    const navigate = useNavigate();
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user:pfpUrl");
    localStorage.removeItem("user:menu");
}