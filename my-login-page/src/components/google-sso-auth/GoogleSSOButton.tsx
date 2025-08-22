import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './GoogleSSOButton.module.scss';

interface GoogleSSOButtonProps {
  title: string;
  onSuccess: (userData: any) => void;
}

const GoogleSSOButton = ({ title = "Continue with Google", onSuccess }: GoogleSSOButtonProps) => {
  const navigate = useNavigate();

  const login = useGoogleLogin({
    scope: 'openid profile email', 
    onSuccess: async (tokenResponse) => {
      try {
        const res = await axios.get('https://openidconnect.googleapis.com/v1/userinfo', {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });

        console.log("User info:", res.data); 

        
        if (onSuccess) {
          onSuccess(res.data);
        }

        
        navigate('/profile', { state: { user: res.data } });

      } catch (error) {
        console.error('Error fetching user info:', error);
      }
    },
    onError: (errorResponse) => {
      console.error('Google Login Failed:', errorResponse);
    },
  });

  return (
    <button type="button" className={styles.googleBtn} onClick={() => login()}>
      {title}
    </button>
  );
};

export default GoogleSSOButton;
