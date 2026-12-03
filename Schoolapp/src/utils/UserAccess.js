export async function Logout(){
    const navigate = useNavigate();
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("sdhome:pfpUrl");
    localStorage.removeItem("sdhome:menu");
}