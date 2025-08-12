
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setHisab, setHisabId } from '../store/authSlice';

export function Retrive() {
  const [hisabNames, setHisabNames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);
  const selectedHisabId = useSelector((state) => state.auth.hisabId);

  useEffect(() => {
    fetchHisabNames();
  }, []);

  const fetchHisabNames = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/v1/hisabname/gethisabname', {
        method: 'GET',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.data) {
        setHisabNames(result.data);
      }
    } catch (error) {
      console.error('Error fetching hisab names:', error);
      setError('Failed to fetch hisab names');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHisab = async (hisabId) => {
    dispatch(setHisabId(hisabId));
    
    try {
      const response = await fetch(`/api/v1/hisab/gethisab/${hisabId}`, {
        method: 'GET',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.data) {
        dispatch(setHisab(result.data));
      }
    } catch (error) {
      console.error('Error fetching hisab details:', error);
      setError('Failed to fetch hisab details');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-6">Retrieve Hisab</h2>
      
      {error && (
        <div className="bg-red-600 text-white p-3 rounded-md mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center text-gray-300">Loading hisab names...</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hisabNames.map((hisab) => (
            <div
              key={hisab._id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                selectedHisabId === hisab._id
                  ? 'border-green-400 bg-green-900/20'
                  : 'border-gray-600 bg-gray-700 hover:border-green-500'
              }`}
              onClick={() => handleSelectHisab(hisab._id)}
            >
              <h3 className="text-lg font-semibold text-white mb-2">
                {hisab.hisabName}
              </h3>
              <p className="text-gray-400 text-sm">
                Created: {new Date(hisab.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {hisabNames.length === 0 && !loading && (
        <div className="text-center text-gray-400 mt-8">
          No hisab found. Create your first hisab to get started.
        </div>
      )}
    </div>
  );
}
