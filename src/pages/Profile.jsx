import React, { useState ,useEffect } from 'react';
import styles from '../styles/Profile.module.css' ;

import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';


const ProfilePage = () => {


  const [user, setUser] = useState({
  initials: '', displayName: '', role: '', memberSince: '',
  userId: '', totalCompleted: 0, trustScore: 0,
  avgEarnings: 0, avgTip: 0, walletBalance: 0,
  totalEarned: 0, totalSpent: 0,
  preferredDestinations: [], pastTrips: [], pastRequests: []
});
  const [showSettings, setShowSettings] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedDestinations, setEditedDestinations] = useState('');

  const [deliveries, setDeliveries] = useState([]);

  const navigate = useNavigate();



  const fetchUserProfile = async () => {
    const token = localStorage.getItem('token');

    console.log('🔄 useEffect triggered');
    
    if (!token) {
      console.warn('⚠️ No token found. Redirecting to login.');
      navigate('/login');
      return;
    }

    console.log('✅ Token found:', token);
    console.log('📡 Sending token to backend API for validation...');

    try {
      console.log("🛰️ Sending request to /api/user/profile");
      const response = await axios.get('http://localhost:5000/api/user/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
          
        },
        
      });
      console.log("✅ Received profile:", response.data);

      console.log('✅ Profile API request successful');
      console.log('📦 Response data:', response.data);

      const userData = response.data;

      // Update user state
      setUser({
        initials: userData.initials,
        displayName: userData.displayName,
        role: userData.role,
        memberSince: userData.memberSince,
        userId: userData.userId,
        totalCompleted: userData.totalCompleted,
        trustScore: userData.trustScore,
        avgEarnings: userData.avgEarnings,
        avgTip: userData.avgTip,  
        walletBalance: userData.walletBalance,
        totalEarned: userData.totalEarned,
        totalSpent: userData.totalSpent,
        preferredDestinations: userData.preferredDestinations || [],
        pastTrips: userData.pastTrips || [],
        pastRequests: userData.pastRequests || [],
      });

      console.log('👤 User state updated successfully');

      // For editable fields
      setEditedName(userData.displayName);
      setEditedDestinations(userData.preferredDestinations.join(', '));
      console.log('📝 Editable fields populated');
    } catch (err) {
      console.error('❌ Error while fetching profile:', err.message || err.response?.data);

      if (err.response?.status === 401) {
        console.warn('🔐 Unauthorized. Redirecting to login.');
        navigate('/login');
      } else if (err.code === 'ECONNABORTED') {
        console.error('⏰ Request timed out');
      } else {
        console.error('💥 Unexpected error:', err.message || err);
      }
    }
  };
useEffect(() => {
  fetchUserProfile();
}, [navigate]);







console.log('User data in ProfilePage:', user);
    

 const handleSave = async () => {
  const updatedDisplayName = editedName;
  const updatedDestinations = editedDestinations.split(',').map(d => d.trim());
  const token = localStorage.getItem('token');

  try {
    const res = await axios.patch('http://localhost:5000/api/user/profile', {
      displayName: updatedDisplayName,
      preferredDestinations: updatedDestinations
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    console.log('✅ Profile updated:', res.data);

    // Update UI state
    setUser(prev => ({
      ...prev,
      displayName: updatedDisplayName,
      preferredDestinations: updatedDestinations
    }));
  
     

    setShowSettings(false);
  } catch (err) {
    console.error('❌ Failed to update profile:', err.response?.data || err.message);
  }
};



const fetchDeliveries = async () => {
  const token = localStorage.getItem('token');
  console.log("📡 Fetching deliveries with token:", token);

  if (!token) {
    console.warn("⚠️ No token found. Skipping deliveries fetch.");
    return;
  }

  try {
    const response = await axios.get('http://localhost:5000/api/deliveries', {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("✅ Deliveries API Response:", response.data);

    setDeliveries(response.data.deliveries);
  } catch (err) {
    console.error('❌ Error fetching deliveries:', err.response?.data || err.message);
  }
};

useEffect(() => {
  fetchUserProfile();
  fetchDeliveries();
}, [navigate]);

const markAsCompleted = async (requestId) => {
  console.log("🖱️ Marking delivery as completed for request:", requestId);
  const token = localStorage.getItem('token');
  try {
    const res = await axios.put(
      `http://localhost:5000/api/deliveries/${requestId}/mark-completed`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("✅ Mark as completed response:", res.data);
    alert('✅ Delivery marked as completed! SMS sent to requester');
    fetchDeliveries();
  } catch (err) {
    console.error('❌ Error marking delivery completed:', err.response?.data || err.message);
  }
};





  if (!user) return <div>Loading...</div>;

  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileHeader}>
        <div className={styles.avatar}>{user.initials}</div>
        <div className={styles.info}>
          <h1>{user.displayName}</h1>
          <p>Member since: {user.memberSince}</p>
          <p>User ID: {user.userId}</p>
        </div>
        <button className={styles.settingsBtn} onClick={() => setShowSettings(prev => !prev)}>
        🖉 Edit Profile
        </button>
      </div>

      {showSettings && (
        <div className={styles.settingsPanel}>
          <h2>Edit Profile</h2>
          <label>
            Display Name:
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
            />
          </label>
          <label>
            Preferred Destinations (comma separated):
            <input
              type="text"
              value={editedDestinations}
              onChange={(e) => setEditedDestinations(e.target.value)}
            />
          </label>
          <div className={styles.settingsButtons}>
            <button className={styles.saveBtn} onClick={handleSave}>Save</button>
            <button className={styles.cancelBtn} onClick={() => setShowSettings(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className={styles.statsSection}>
        <div className={styles.statCard}>Total Completed: {user.totalCompleted}</div>
        <div className={styles.statCard}>Trust Score: {user.trustScore}</div>
        <div className={styles.statCard}>Avg Earnings: ₹{user.avgEarnings}</div>
        <div className={styles.statCard}>Avg Tip: ₹{user.avgTip}</div>
        <div className={styles.statCard}>Wallet Balance: ₹{user.walletBalance}</div>
        <div className={styles.statCard}>Total Earned: ₹{user.totalEarned}</div>
        <div className={styles.statCard}>Total Spent: ₹{user.totalSpent}</div>
      </div>

      <div className={styles.preferred}>
        <h2>Preferred Destinations</h2>
        <ul>
          {user.preferredDestinations.map((place, index) => (
            <li key={index}>{place}</li>
          ))}
        </ul>
      </div>


      <div className={styles.deliveriesSection}>
  <h2>My Deliveries</h2>
  {deliveries.length === 0 ? (
    <p>⚠️ No deliveries assigned yet.</p>
  ) : (
    deliveries.map(delivery => (
      <div key={delivery.id} className={styles.deliveryCard}>
        <h3>{delivery.item_name}</h3>
        <p>Status: {delivery.status}</p>
        <p>Requester: {delivery.requester_name}</p>
        {delivery.status === 'assigned' && (
          <button onClick={() => markAsCompleted(delivery.id)}>
            Mark as Completed
          </button>
        )}
      </div>
    ))
  )}
</div>



      {/* <div className={styles.trips}>
        <h2>Past Trips</h2>
        {user.pastTrips.map((trip, index) => (
          <div key={index} className={styles.tripCard}>
            <h3>{trip.location}</h3>
            <p>Items: {trip.items}</p>
            <p>Earned: ₹{trip.earned}</p>
            <p>Status: {trip.status}</p>
            <p>Review: “{trip.review}”</p>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default ProfilePage; 
