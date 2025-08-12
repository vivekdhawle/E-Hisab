
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

export function Hisabs() {
  const [hisabs, setHisabs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const selectedHisabId = useSelector((state) => state.auth.hisabId);
  const hisabData = useSelector((state) => state.auth.hisab);

  useEffect(() => {
    if (selectedHisabId) {
      fetchHisabDetails();
    }
  }, [selectedHisabId]);

  const fetchHisabDetails = async () => {
    if (!selectedHisabId) return;

    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/v1/hisab/gethisab/${selectedHisabId}`, {
        method: 'GET',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.data) {
        setHisabs(result.data);
      }
    } catch (error) {
      console.error('Error fetching hisab details:', error);
      setError('Failed to fetch hisab details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-6">My Hisabs</h2>
      
      {error && (
        <div className="bg-red-600 text-white p-3 rounded-md mb-4">
          {error}
        </div>
      )}

      {!selectedHisabId ? (
        <div className="text-center text-gray-400 mt-8">
          Please select a hisab from the Retrieve Hisab page to view details.
        </div>
      ) : loading ? (
        <div className="text-center text-gray-300">Loading hisab details...</div>
      ) : (
        <div className="space-y-4">
          {Array.isArray(hisabs) && hisabs.map((hisab, index) => (
            <div
              key={hisab._id || index}
              className="p-4 bg-gray-700 rounded-lg border border-gray-600"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Description
                  </label>
                  <p className="text-white">{hisab.description}</p>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Amount
                  </label>
                  <p className="text-green-400 font-semibold">₹{hisab.amount}</p>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Date
                  </label>
                  <p className="text-gray-300">
                    {new Date(hisab.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {(!hisabs || hisabs.length === 0) && (
            <div className="text-center text-gray-400 mt-8">
              No hisab entries found for the selected hisab.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
