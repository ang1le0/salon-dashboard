import { useState, useEffect } from "react";

function Booking() {
  const services = [
    "تنظيف بشرة عميق",
    "قص شعر",
    "صبغة شعر",
    "مكياج ناعم",
    "باديكير",
  ];

  const [selectedServices, setSelectedServices] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookings, setBookings] = useState([]);
  const [success, setSuccess] = useState(false);
  const [availableServices, setAvailableServices] = useState([]);

  // تحميل الخدمات النشطة
  useEffect(() => {
    const saved = localStorage.getItem("services");
    if (saved) {
      const activeOnly = JSON.parse(saved).filter(
        (s) => s.status === "نشط"
      );
      setAvailableServices(activeOnly);
    }
  }, []);

  // تحميل الحجوزات المحفوظة
  useEffect(() => {
    const savedBookings = localStorage.getItem("bookings");
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  const deleteBooking = (id) => {
    const confirmDelete = window.confirm("هل أنت متأكد من إلغاء هذا الحجز؟");
    if (!confirmDelete) return;

    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const removeService = (service) => {
    setSelectedServices(selectedServices.filter((s) => s !== service));
  };

 const addBooking = () => {
  if (selectedServices.length === 0 || !date || !time) return;

  const savedServices = JSON.parse(localStorage.getItem("services")) || [];

  const totalPrice = selectedServices.reduce((sum, serviceName) => {
    const service = savedServices.find((s) => s.name === serviceName);
    return sum + (service?.price || 0);
  }, 0);

  const newBooking = {
    id: Date.now(),
    services: selectedServices,
    date,
    time,
    totalPrice, 
  };

  const updatedBookings = [newBooking, ...bookings];

  setBookings(updatedBookings);
  localStorage.setItem("bookings", JSON.stringify(updatedBookings));

  setSelectedServices([]);
  setDate("");
  setTime("");
  setSuccess(true);

  setTimeout(() => setSuccess(false), 3000);
};

  return (
    <div>
      <h2>حجز موعد</h2>

      {/* اختيار الخدمات */}
      <div className="booking-box">
        <h4>اختاري الخدمات</h4>

        {availableServices.length === 0 ? (
          <p style={{ color: "#999" }}>لا توجد خدمات متاحة حاليًا</p>
        ) : (
          availableServices.map((service) => (
            <label key={service.id} className="service-check">
              <input
                type="checkbox"
                checked={selectedServices.includes(service.name)}
                onChange={() => toggleService(service.name)}
              />
              {service.name}
            </label>
          ))
        )}

        {/* الخدمات المختارة */}
        {selectedServices.length > 0 && (
          <div className="selected-services">
            {selectedServices.map((service) => (
              <span key={service} className="service-tag">
                {service}
                <button onClick={() => removeService(service)}>×</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* التاريخ والوقت */}
      <div className="booking-box">
        <h4>اختاري التاريخ والوقت</h4>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      {/* زر التأكيد */}
      <button
        className="add-btn"
        onClick={addBooking}
        disabled={selectedServices.length === 0 || !date || !time}
      >
        تأكيد الحجز
      </button>

      {/* رسالة النجاح */}
      {success && (
        <div className="success-msg">
          تم حجز الموعد بنجاح 🌸
        </div>
      )}

      {/* جدول الحجوزات */}
      {bookings.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>الخدمات</th>
              <th>التاريخ</th>
              <th>الوقت</th>
              <th>السعر</th>
              <th>الإجراءات</th>
            </tr>
            </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.services.join(" ، ")}</td>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>{b.totalPrice} ر.س</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteBooking(b.id)}
                  >
                    إلغاء
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Booking;