
import { Outlet, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoute } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

function MainPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const handleLogout = async () => {
    try {
      await fetch('/api/v1/users/logout', {
        method: 'GET',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    dispatch(logoute());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation Header */}
      <nav className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="text-green-400 text-2xl font-bold">
                E<span className="text-gray-300">-</span>H<span className="text-green-400">is</span>ab
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <NavLink 
                to="/main/retrive" 
                className={({isActive}) => 
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-green-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                Retrieve Hisab
              </NavLink>
              
              <NavLink 
                to="/main/hisabs" 
                className={({isActive}) => 
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-green-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                My Hisabs
              </NavLink>
              
              <div className="text-gray-300 px-3 py-2">
                Welcome, {userData?.fullname || userData?.username}
              </div>
              
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4">
        <Outlet />
      </main>
    </div>
  );
}

export default MainPage;
