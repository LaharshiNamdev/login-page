import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import styles from './SignIn.module.scss';
import GoogleSSOButton from '../../components/google-sso-auth/GoogleSSOButton';

const SignIn = () => {
  const navigate = useNavigate();

  const initialValues = {
    email: '',
    password: '',
  };

  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email').required('Email is Required'),
    password: Yup.string().required('Password is Required'),
  });

  const handleSubmit = (values: any) => {
    alert('Form submitted:\n' + JSON.stringify(values, null, 2));
  };

 
  const handleGoogleLoginSuccess = (userData: any) => {
    console.log('Google user data:', userData);
    navigate('/profile', { state: { user: userData } });
  };

  return (
    <div className={styles.signinContainer}>
      <div className={styles.leftPanel}>
        <h2>Welcome back!</h2>
        <p>Sign in with your existing account.</p>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formCard}>
          <h3>Login</h3>
          <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
            {({ touched, errors }) => (
              <Form className={styles.form}>
                <div>
                  <Field
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className={touched.email && errors.email ? styles.errorInput : ''}
                  />
                  <ErrorMessage name="email" component="div" className={styles.errorText} />
                </div>

                <div>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className={touched.password && errors.password ? styles.errorInput : ''}
                  />
                  <ErrorMessage name="password" component="div" className={styles.errorText} />
                </div>

                <div className={styles.formGroupRow}>
                  <div className={styles.checkboxContainer}>
                    <Field type="checkbox" name="remember" />
                    <label htmlFor="remember">Remember me</label>
                  </div>
                  <span className={styles.forgotText}>Forgot Password?</span>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Log in
                </button>

                <div className={styles.orDivider}>or</div>

                
                <GoogleSSOButton title="Sign in with Google" onSuccess={handleGoogleLoginSuccess} />
              </Form>
            )}
          </Formik>

          <p className={styles.switchLink}>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
