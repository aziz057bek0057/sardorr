import React, { useState } from 'react';

function BookingForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: 1,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name) errs.name = 'Ism majburiy';
    if (!formData.date) errs.date = 'Sana tanlang';
    if (!formData.time) errs.time = 'Vaqt tanlang';
    if (formData.guests < 1) errs.guests = '1 yoki undan ko‘p mehmonlar bo‘lishi kerak';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      alert("Buyurtma yuborildi!");
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <label htmlFor="name">Ism:</label>
      <input id="name" name="name" value={formData.name} onChange={handleChange} aria-invalid={!!errors.name} />
      {errors.name && <p>{errors.name}</p>}

      <label htmlFor="date">Sana:</label>
      <input id="date" name="date" type="date" value={formData.date} onChange={handleChange} />
      {errors.date && <p>{errors.date}</p>}

      <label htmlFor="time">Vaqt:</label>
      <select id="time" name="time" value={formData.time} onChange={handleChange}>
        <option value="">-- Tanlang --</option>
        <option value="18:00">18:00</option>
        <option value="19:00">19:00</option>
      </select>
      {errors.time && <p>{errors.time}</p>}

      <label htmlFor="guests">Mehmonlar soni:</label>
      <input id="guests" name="guests" type="number" min="1" value={formData.guests} onChange={handleChange} />
      {errors.guests && <p>{errors.guests}</p>}

      <button type="submit">Jo'natish</button>
    </form>
  );
}

export default BookingForm;