
import styles from './UserProfile.module.scss';
import { useLocation, useNavigate } from 'react-router-dom';

const UserProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  

  const user = location.state?.user;

  if (!user) {
    
    navigate('/signin');
    return null;
  }

  return (
    <div className={styles.profileContainer}>
      <h2>User Profile</h2>
      {user.picture && <img src={user.picture} alt="Profile" className={styles.profilePic} />}
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
          </div>
  );
};

export default UserProfile;
