
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import styles from './SignUp.module.scss'; 
import GoogleSSOButton from '../../components/google-sso-auth/GoogleSSOButton';

const SignUp = () => {
  const navigate = useNavigate();

  const initialValues = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const handleSubmit = (values: any) => {
    alert('Form submitted:\n' + JSON.stringify(values, null, 2));
  };


  const handleGoogleSignupSuccess = (userData: any) => {
    console.log('Google user data for signup:', userData);
    navigate('/profile', { state: { user: userData } });
  };

  return (
    <div className={styles.signupContainer}>
      <div className={styles.leftPanel}>
        <h2>Join us today!</h2>
        <p>Sign up and start your journey with us.</p>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formCard}>
          <h3>Register Now</h3>
          <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
            {() => (
              <Form className={styles.form}>
                <div>
                  <Field name="name" type="text" placeholder="Enter your name" />
                  <ErrorMessage name="name" component="div" className={styles.error} />
                </div>

                <div>
                  <Field name="email" type="email" placeholder="Enter your email" />
                  <ErrorMessage name="email" component="div" className={styles.error} />
                </div>

                <div>
                  <Field name="password" type="password" placeholder="Create a password" />
                  <ErrorMessage name="password" component="div" className={styles.error} />
                </div>

                <div>
                  <Field name="confirmPassword" type="password" placeholder="Confirm password" />
                  <ErrorMessage name="confirmPassword" component="div" className={styles.error} />
                </div>

                <button type="submit" className={styles.submitBtn}>Register Now</button>

                <div className={styles.orDivider}>or</div>

                {/* Google SSO button with onSuccess callback */}
                <GoogleSSOButton title="Sign up with Google" onSuccess={handleGoogleSignupSuccess} />

                <p className={styles.switchLink}>
                  Already have an account? <Link to="/signin">Login now</Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
