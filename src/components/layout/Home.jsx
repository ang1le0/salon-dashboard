import { useEffect, useState } from "react";
import StatCard from "../layout/StatCard";

function Home() {
  const [totalBookings, setTotalBookings] = useState(0);
  const [activeServicesCount, setActiveServicesCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0); 

  const updateTotalBookings = () => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setTotalBookings(savedBookings.length);
  };

  const updateActiveServices = () => {
    const savedServices = JSON.parse(localStorage.getItem("services")) || [];
    const activeServices = savedServices.filter(
      (service) => service.status === "نشط"
    );
    setActiveServicesCount(activeServices.length);
  };

  const updateTotalRevenue = () => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const sum = savedBookings.reduce(
      (total, booking) => total + (booking.totalPrice || 0),
      0
    );

    setTotalRevenue(sum);
  };

  useEffect(() => {
    updateTotalBookings();
    updateActiveServices();
    updateTotalRevenue();
  }, []);

  return (
    <div className="dashboard">
      <h2>🌷 أهلًا بك في دلوعتي</h2>

      <div className="cards-container">
        <StatCard title="الحجوزات" value={totalBookings} />
        <StatCard title="الخدمات المتوفرة" value={activeServicesCount} />
        <StatCard title="إجمالي الإيرادات" value={`${totalRevenue} ر.س`} />
      </div>
    </div>
  );
}

export default Home;