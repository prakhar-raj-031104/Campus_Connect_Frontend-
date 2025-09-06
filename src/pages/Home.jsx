import React, { useEffect, useState } from 'react';
import PageTransition from '../components/PageTransition';
import ScrollAnimation from '../components/animations/ScrollAnimation';
import styles from '../styles/Home.module.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [userName, setUserName] = useState("User");
  const [requests, setRequests] = useState([]);
  const [trips, setTrips] = useState([]);
  const [sending, setSending] = useState(false);
  const [sendingId, setSendingId] = useState(null);



  useEffect(() => {
    const fetchUserAndRequests = async () => {
      try {
        const token = localStorage.getItem("token");

        // Fetch user
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setUserName(res.data.user.name);

        // Fetch requests
        const reqRes = await axios.get("http://localhost:5000/api/requests", {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });

        setRequests(reqRes.data.requests);


        // Fetch trips
        const tripRes = await axios.get("http://localhost:5000/api/trips");
        setTrips(tripRes.data.trips);




      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchUserAndRequests();
  }, []);


  const handleOffer = async (requestId) => {
    if (sending) return;
    setSending(true);
    try {
      setSendingId(requestId);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Login first.");
        return;
      }

      const res = await axios.post(
        'http://localhost:5000/api/offer',
        { requestId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true, // optional but good to include
        }
      );

      console.log("Offer response:", res.data);
      alert("📩 SMS sent!");

      setRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === requestId ? { ...req, offer_status: "asked" } : req
      )
    );
      
    } catch (error) {
      console.error("Offer error:", error);
      alert("Failed to send SMS.");
    } finally {
      setSending(false);
      setSendingId(null);
    }
  };






  return (
    <PageTransition>
      <div className={styles.home}>
        <div className={styles.homeTop}>
          <div className={styles.mainCard}>
            <h2 className={styles.mainTitle}>Welcome back, {userName}!</h2>
            <p style={{ textAlign: 'left', width: '100%' }}>
              Would you like to:<br /><br />
            </p>
            <div className={styles.actionsGrid}>
              <Link to="/posttrip" className={styles.actionCard}>
                <div className={styles.actionIcon}>🚗</div>
                <div>
                  <h3 className={styles.actionTitle}>Post a Trip</h3>
                  <p className={styles.actionDescription}>Heading out? Offer to deliver for others.</p>
                </div>
              </Link>
              <Link to="/postrequest" className={styles.actionCard}>
                <div className={styles.actionIcon}>📦</div>
                <div>
                  <h3 className={styles.actionTitle}>Post a Request</h3>
                  <p className={styles.actionDescription}>Need something? Request a delivery from your peers.</p>
                </div>
              </Link>
            </div>
            <div className={styles.summaryStats}>
              <div>
                <div className={styles.statRow}><span className={styles.statLabel}>Deliveries Completed:</span> <span className={styles.statValue}>7</span></div>
                <div className={styles.statRow}><span className={styles.statLabel}>Items Received:</span> <span className={styles.statValue}>3</span></div>
              </div>
            </div>
          </div>

          <div className={styles.mainCard}>
            <h2 className={styles.mainTitle}>Your Recent Activity</h2>
            <div className={styles.activityGrid}>
              <div className={styles.activityCard}>
                <div className={styles.activityIcon}>🚗</div>
                <div>
                  <h4 className={styles.activityTitle}>Trip to Walmart</h4>
                  <p className={styles.activityMeta}>
                    <span className={styles.smallerText}>You posted a trip • 2 hours ago</span>
                  </p>
                  <Link to="/profile" className={styles.profileLink}>View All Trips ➤</Link>
                </div>
              </div>
              <div className={styles.activityCard}>
                <div className={styles.activityIcon}>📦</div>
                <div>
                  <h4 className={styles.activityTitle}>Requested: Water Bottle</h4>
                  <p className={styles.activityMeta}>
                    <span className={styles.smallerText}>You requested a delivery • 1 day ago</span>
                  </p>
                  <Link to="/profile" className={styles.profileLink}>View All Requests ➤</Link>
                </div>
              </div>
              <div className={styles.activityCard}>
                <div className={styles.activityIcon}>🤝</div>
                <div>
                  <h4 className={styles.activityTitle}>Delivery Completed</h4>
                  <p className={styles.activityMeta}>
                    <span className={styles.smallerText}>You delivered groceries • 3 days ago</span>
                  </p>
                </div>
              </div>
            </div>
            <div className={styles.summaryStats}>
              {/* <div>
                <div className={styles.statRow}><span className={styles.statLabel}><span className={styles.smallerText}>Your Earnings:</span></span> <span className={styles.statValue}><span className={styles.smallerText}>₹250</span></span></div>
                <div className={styles.statRow}><span className={styles.statLabel}><span className={styles.smallerText}>Your Savings:</span></span> <span className={styles.statValue}><span className={styles.smallerText}>₹100</span></span></div>
              </div> */}
              <Link to="/profile" className={styles.profileLink}><span className={styles.smallerText}>Go to Profile ➤</span></Link>
            </div>
          </div>
        </div>
        <div className={styles.mainCard}>
          <h2 className={styles.mainTitle}>Available Requests</h2>
          <ul className={styles.requestList}>
            {requests.length === 0 ? (
              <li>No requests available yet.</li>
            ) : (
              requests.map((req) => (
                <li key={req.id} className={styles.requestItem}>
                  <div>
                    <strong>{req.item_name}</strong> – Needed by {req.by_date}<br />
                    <em>{req.notes || 'No notes provided.'}</em>
                    <br />
                    <strong>{req.offered_money ? `Offered Money: ₹${req.offered_money}` : 'No offer made yet.'}</strong>
                  </div>






                  {/* ✅ Render actual image if available */}
                  {req.image && (
                    <img
                      src={req.image}
                      alt={req.item_name}
                      className={styles.requestImage}
                      onError={(e) => e.target.style.display = 'none'}
                    />
                  )}


                  {req.status === 'assigned' ? (
  <span className={styles.assignedTag}>✅ Assigned</span>
) : req.is_owner ? (
  <span className={styles.yourRequestTag}>Your Request</span>
) : req.offer_status === 'asked' ? (
  <button className={styles.askedButton} disabled>Asked</button>
) : (
  <button
    className={styles.offerButton}
    onClick={() => handleOffer(req.id)}
    disabled={sendingId === req.id}
  >
    {sendingId === req.id ? "Sending..." : "Offer to Deliver"}
  </button>
)}






                </li>
              ))
            )}
          </ul>


          <Link to="/postrequest" className={styles.postRequestLink}>Post a Request ➤</Link>
        </div>



        <div className={styles.mainCard}>
          <h2 className={styles.mainTitle}>Available Trips</h2>
          <ul className={styles.requestList}>
            {trips.length === 0 ? (
              <li>No trips available yet.</li>
            ) : (
              trips.map((trip) => (
                <li key={trip.id} className={styles.requestItem}>
                  <div>
                    <strong>To {trip.destination}</strong> – {trip.date} at {trip.time}<br />
                    <em>{trip.notes || 'No notes provided.'}</em>
                  </div>
                  <button
                    className={styles.offerButton}
                    onClick={() => console.log(`Join trip ID ${trip.id}`)}
                  >
                    Join Trip
                  </button>
                </li>
              ))
            )}
          </ul>
          <Link to="/posttrip" className={styles.postRequestLink}>Post a Trip ➤</Link>
        </div>



      </div>
    </PageTransition>
  );
};

export default Home;
