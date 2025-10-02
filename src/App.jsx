import React, { useRef, useState } from "react";
import { Bounce, ToastContainer, toast } from "react-toastify";

const ExpenseSplitter = () => {
  const [friend, setFriend] = useState(["You"]);

  const [expence, setExpence] = useState([]);

  const totalGet = expence
    .filter((e) => e.payee === "You")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalOwe = expence
    .filter((e) => e.payee !== "You")
    .reduce((sum, e) => sum + e.amount, 0);

  let friendValue = useRef();
  let title = useRef();
  let amount = useRef();
  let payee = useRef();

  let addFriendForm = (e) => {
    e.preventDefault();
    let friendInfo = friendValue.current.value;
    if (friendInfo == "") return;
    toast("Friend Added", {
      theme: "light",
    });
    setFriend([...friend, friendInfo]);
    friendValue.current.value = "";
  };

  let addExpenceForm = (e) => {
    e.preventDefault();
    let titleData = title.current.value;
    let amountData = parseInt(amount.current.value);
    let payeeData = payee.current.value;

    if (titleData === "" || amountData === "" || payeeData === "") return;

    let allExpence = {
      title: titleData,
      amount: amountData,
      payee: payeeData,
    };

    title.current.value = "";
    amount.current.value = "";
    toast("Expense Added", {
      theme: "light",
    });
    setExpence([...expence, allExpence]);
  };

  let deleteFriend = (index) => {
    let filteredData = friend.filter((_, e) => e !== index);
    toast("Friend Deleted", {
      theme: "light",
    });
    setFriend(filteredData);
  };

  let deleteExpense = (index) => {
    let filteredData = expence.filter((_, e) => e !== index);
    toast("Expense Deleted", {
      theme: "light",
    });
    setExpence(filteredData);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-indigo-700 mb-6">
          💰 Expense Splitter
        </h1>
        <div className="flex w-full max-w-6xl gap-6 flex-col lg:flex-row">
          {/* Left Section - Add Expense & Friends */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Add Expense */}
            <form onSubmit={addExpenceForm}>
              <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col">
                <h2 className="text-lg font-semibold mb-4">➕ Add Expense</h2>

                <input
                  type="text"
                  ref={title}
                  placeholder="Expense title"
                  className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                />
                <input
                  ref={amount}
                  type="number"
                  placeholder="Amount"
                  className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                />
                <select
                  ref={payee}
                  defaultValue="You"
                  className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                >
                  {friend.map((e, index) => (
                    <option key={index}>{e}</option>
                  ))}
                </select>

                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
                  Add Expense
                </button>
              </div>
            </form>

            {/* Friends Section */}
            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">👥 Friends</h2>

              {/* Add Friend */}
              <form onSubmit={addFriendForm}>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="Enter friend name"
                    ref={friendValue}
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                  >
                    Add
                  </button>
                </div>
              </form>

              {/* Friend List */}
              <ul className="space-y-2">
                {friend.map((e, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center p-2 border rounded-lg bg-gray-50"
                  >
                    {e !== "You" ? (
                      <div className="flex justify-between w-full">
                        <div>
                          <span className="font-medium">{e}</span>
                        </div>
                        <div>
                          <button
                            onClick={() => deleteFriend(index)}
                            className="text-red-500 text-sm hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <span className="font-medium">{e}</span>
                        <button className="text-red-500 text-sm hover:underline"></button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex-[2] flex flex-col gap-6">
            {/* Expenses */}
            <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">📜 Expenses</h2>

              {/* Expense List */}
              <ul className="space-y-3 flex-1 overflow-y-auto">
                {expence.map((e, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center p-3 border rounded-lg bg-gray-50"
                  >
                    <div>
                      <p className="font-medium">{e.title}</p>
                      <p className="text-sm text-gray-500">
                        ₹{e.amount} • {e.payee} Paid
                      </p>
                    </div>

                    {/* Actions Section */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => deleteExpense(index)}
                        className="text-red-600 text-sm font-medium hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Balance Summary - separate card */}
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">💳 Balance Summary</h2>
              <div className="flex justify-between text-sm">
                <p className="text-green-600 font-medium">
                  You should get: ₹ {totalGet}
                </p>
                <p className="text-red-600 font-medium">
                  You owe: ₹ {totalOwe}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </>
  );
};

export default ExpenseSplitter;
