import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();
    const handleLogout = () => {
  localStorage.removeItem("user");
  window.location.href = "/login";
};


  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/login");
      return;
      
    }
    
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <h1>
            Welcome, {user ? user.name : "User"} 👋
          </h1>

          <p>
            Manage your credibility and grow your business with Outpro.
          </p>

          <button className="logout-btn" onClick={handleLogout}> Logout </button>
        </div>

        <div className="dashboard-cards">

          <div className="dashboard-card"
          onClick={()=>navigate("/leads")}
          style={{cursor:"pointer"}}>
            <div className="number">12</div>
            <h3>Leads Generated</h3>
            <p>
              Track leads generated through your Outpro profile.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="number">8</div>
            <h3>Testimonials</h3>
            <p>
              Manage customer testimonials and social proof.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="number">24</div>
            <h3>Profile Views</h3>
            <p>
              See how many people are viewing your credibility profile.
            </p>
          </div>

        </div>

        

      </div>
    </div>
  );
}

export default Dashboard;