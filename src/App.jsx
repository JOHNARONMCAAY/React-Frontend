import Header from "./components/Header.jsx";
import UserCards from "./components/Usercards.jsx";
import { useState } from "react";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();


    const user = { name, email, password };
    console.log(user);

  
    setUsers([...users, user]);

  
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <>
      <Header name={"Aron"} course={"BSIT"} />

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-5 m-5">
          
          <div className="flex-1 border-2 border-green-600 rounded-lg p-5 shadow-xl bg-white">
            <h2 className="text-2xl font-semibold mb-4 text-center">Input Details</h2>

            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                className="border-2 border-green-500 p-2 bg-white rounded"
                placeholder="Enter your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                className="border-2 border-green-500 p-2 bg-white rounded"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                className="border-2 border-green-500 p-2 bg-white rounded"
                placeholder="Enter your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold shadow-md transition"
            >
              Save
            </button>
          </div>

          
          <div className="flex-1 border-2 border-green-600 rounded-lg p-5 shadow-xl bg-white ">
            <h2 className="text-2xl font-semibold mb-4 text-center">Output</h2>

            
            <UserCards users={users} />
          </div>
        </div>
      </form>
    </>
  );
}

export default App;
