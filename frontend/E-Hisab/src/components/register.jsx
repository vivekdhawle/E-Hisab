
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { logine, logoute } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState("");
  const [fullname, setfullname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const formData = new FormData();
    formData.append("username", username);
    formData.append("fullname", fullname);
    formData.append("email", email);
    formData.append("password", password);

    try {
      const response = await fetch("/api/v1/users/register", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setSuccessMessage(result.message);
      console.log(result);

      if (result.message === "Registration successfull!!") {
        console.log('Registration successful, attempting login...');
        const nformData = new FormData();
        nformData.append("username", username);
        nformData.append("password", password);
        nformData.append("email", email);

        const resp = await fetch("/api/v1/users/login", {
          method: "POST",
          body: nformData,
        });

        if (!resp.ok) {
          throw new Error(`HTTP error! status: ${resp.status}`);
        }

        const loginResult = await resp.json();
        console.log(loginResult);

        if (loginResult.message === "user logged in") {
          const userData = {
            _id: loginResult.data.user._id,
            username: username,
            email: email,
            password: password,
            fullname: fullname
          };
          dispatch(logoute());
          dispatch(logine({ userData }));
          navigate("/main/retrive");
        }
      }
    } catch (error) {
      console.error("Registration error:", error);
      setErrorMessage("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-green-400 mb-6 text-center">Register</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:border-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={fullname}
              onChange={(e) => setfullname(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:border-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:border-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:border-green-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white font-bold py-2 px-4 rounded-md transition duration-300"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {successMessage && (
          <p className="text-green-400 text-center mt-4">{successMessage}</p>
        )}
        {errorMessage && (
          <p className="text-red-400 text-center mt-4">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}

export default Register;
