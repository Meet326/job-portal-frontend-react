import { Navigate } from 'react-router-dom';
import Loader from './Loader';

const PrivateRoute = ({ role, children, user, isLoading }) => {

  if (isLoading) {
    return <Loader />
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role?.trim() !== role) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default PrivateRoute;
