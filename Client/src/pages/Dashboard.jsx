import { useEffect, useState } from "react";
import { getRestaurants } from "../services/api.js";
import RestaurantCard from "../components/RestaurantCard.jsx";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getRestaurants()
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Restaurants</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {restaurants.map((r) => (
          <RestaurantCard
            key={r._id}
            restaurant={r}
            onClick={() => navigate(`/restaurant/${r._id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
