import axios from 'axios';

const DelivererMarkDeliveryButton = ({ requestId }) => {
  const markAsDelivered = async () => {
    try {
      await axios.put(`/api/delivery/${requestId}/mark-pending-review`);
      alert('Delivery marked pending review');
    } catch (error) {
      alert('Failed to mark delivery');
        console.error('Error marking delivery:', error);
    }
  };

  return <button onClick={markAsDelivered}>Mark Delivery as Done</button>;
};

export default DelivererMarkDeliveryButton;
