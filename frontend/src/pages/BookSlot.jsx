jsx


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


const submit = async (e) => {
e.preventDefault();
try {
const res = await createBooking(form);
if (res.data && res.data.success) {
setStatus('Booking successful. Our team will contact you.');
setForm({ name: '', email: '', phone: '', tour_date: '', destination: 'Hunza', people: 1 });
}
} catch (err) {
console.error(err);
setStatus('Booking failed.');
}
};


return (
<div className="container">
<h2>Book Your Slot</h2>
<form onSubmit={submit} className="form">
<label>Name</label>
<input name="name" value={form.name} onChange={handleChange} required />


<label>Email</label>
<input name="email" type="email" value={form.email} onChange={handleChange} required />


<label>Phone</label>
<input name="phone" value={form.phone} onChange={handleChange} />


<label>Tour Date</label>
<input name="tour_date" type="date" value={form.tour_date} onChange={handleChange} />


<label>Destination</label>
<select name="destination" value={form.destination} onChange={handleChange}>
<option>Hunza</option>
<option>Skardu</option>
<option>Fairy Meadows</option>
</select>


<label>People</label>
<input name="people" type="number" min="1" value={form.people} onChange={handleChange} />


<button type="submit">Book Now</button>
{status && <p className="status">{status}</p>}
</form>
</div>
);
}