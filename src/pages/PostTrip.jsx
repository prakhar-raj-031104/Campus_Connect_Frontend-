import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import axios from 'axios';
import DatePicker from  'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from '../styles/PostTrip.module.css';
import ThankU from '../components/Thanks';
import { useNavigate } from 'react-router-dom';

 
const PostTrip = () => {
    const navigate = useNavigate();
    const [destination, setDestination] = useState('');
    const [date , setDate] = useState(new Date());
    const [timeSlot, setTimeSlot] = useState('Morning');
    const [time , setTime] = useState("00:00");
    const [capacity , setCapacity] = useState('');
    const [notes , setNotes ] = useState('');
    const [transport , setTransport] = useState('');
    const [loading , setLoading] = useState(false);
    const [showThankYou, setShowThankYou] = useState(false);


    const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  const formattedDate = date.toISOString().split('T')[0];

  const data = {
    destination,
    date: formattedDate,
    timeSlot,
    time,
    capacity,
    notes,
    transport,
  };

  try {
    setShowThankYou(true);

    const token = localStorage.getItem('token'); // ✅ get token
    const response = await axios.post('http://localhost:5000/api/posttrip', data, {
      headers: {
        Authorization: `Bearer ${token}` // ✅ send token
      }
    });

    alert('Trip posted successfully!');
    console.log('Trip posted:', response.data);
  } catch (error) {
    console.error('Error posting trip:', error);
    alert('Failed to post trip');
  } finally {
    setLoading(false);
  }
};



    const handleClose = () => {
       setShowThankYou(false);
       navigate('/home');
};

  return (
    <PageTransition>
    <div className={styles.container}>
        <h2 className={styles.title}>Post New Trip</h2>
        <h6> &lt;Fields marked with &#40;&#42;&#41; are required&gt; </h6>
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.ele}>
                <label>Destination&#42;</label>
                <input type="text" value={destination} onChange={(e)=> setDestination(e.target.value)} placeholder='e.g. surya mall' required/>
            </div>
            <div className={styles.ele}>
                <label> Date&#42;</label>
                <DatePicker selected={date} onChange={(date) => setDate(date)} dateFormat="dd mm yyyy" className="date"/>
            </div>
            <div className={styles.timeBlock + ' ' + styles.ele + ' ' + styles.timeslot}>
                <div className={styles.slot}>
                    
                <label>Time Slot&#42;</label>
                <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} required>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                </select>
                </div>

                <div className={styles.timeBlock + ' ' + styles.time}>
                    <label>Time</label>
                    <input type='time' value={time} onChange={(e)=> setTime(e.target.value)}  />
                </div>
            </div>

            <div className={styles.ele}>
                <label>Capacity</label>
                <input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder='Number of items' required min={1}/>
            </div>

            <div className={styles.ele}>
                <label>Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder='Any additional information'/>
            </div>
            <div className={styles.ele}>
                <label>Transport</label>
                <input type="text" value={transport} onChange={(e) => setTransport(e.target.value)} placeholder='e.g. scooty' required/>
            </div>





            <button type="submit" className={styles.submitbutton} disabled={loading}  >
                {loading? 'Posting Trip..' : 'Post Trip'}
            </button>
        </form>
    </div>

    {showThankYou && <ThankU onClose={handleClose} />}
    </PageTransition>
  );
};

export default PostTrip