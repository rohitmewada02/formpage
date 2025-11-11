import React, { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    country: "India",
    address: "",
    city: "",
    state: "",
    postalcode: "",
    comments: false,
    candidates: false,
    offers: false,
    mode: "no push notification",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-lg border border-gray-200"
      >
        <h1 className="text-2xl font-semibold mb-6">Profile Form</h1>

        {/* First Name */}
        <label className="block font-medium">First Name</label>
        <input
          type="text"
          name="firstname"
          value={formData.firstname}
          onChange={handleChange}
          placeholder="John"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* Last Name */}
        <label className="block font-medium">Last Name</label>
        <input
          type="text"
          name="lastname"
          value={formData.lastname}
          onChange={handleChange}
          placeholder="Doe"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* Email */}
        <label className="block font-medium">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="abcd@gmail.com"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* Country */}
        <label className="block font-medium">Country</label>
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        >
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="Russia">Russia</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Srilanka">Srilanka</option>
        </select>
        <br />

        {/* Address */}
        <label className="block font-medium">Street Address</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="1234 Main St"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* City */}
        <label className="block font-medium">City</label>
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Indore"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* State */}
        <label className="block font-medium">State</label>
        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          placeholder="Madhya Pradesh"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        {/* Postal Code */}
        <label className="block font-medium">Postal Code</label>
        <input
          type="text"
          name="postalcode"
          value={formData.postalcode}
          onChange={handleChange}
          placeholder="452011"
          className="mt-1 w-full border p-2 rounded-md focus:ring focus:ring-blue-300"
        />
        <br />

        <h2 className="font-semibold text-lg mt-4 mb-2">By Email</h2>

        {/* Comments */}
        <div className="flex gap-2 items-center">
          <input
            type="checkbox"
            name="comments"
            checked={formData.comments}
            onChange={handleChange}
          />
          <label>Comments</label>
        </div>
        <p className="text-sm text-gray-500 ml-6">
          Get notified when someone posts a comment.
        </p>
        <br />

        {/* Candidates */}
        <div className="flex gap-2 items-center">
          <input
            type="checkbox"
            name="candidates"
            checked={formData.candidates}
            onChange={handleChange}
          />
          <label>Candidates</label>
        </div>
        <p className="text-sm text-gray-500 ml-6">
          Get notified when a candidate applies for a job.
        </p>
        <br />

        {/* Offers */}
        <div className="flex gap-2 items-center">
          <input
            type="checkbox"
            name="offers"
            checked={formData.offers}
            onChange={handleChange}
          />
          <label>Offers</label>
        </div>
        <p className="text-sm text-gray-500 ml-6">
          Get notified when a candidate accepts or rejects an offer.
        </p>
        <br />

        <h2 className="font-semibold text-lg mt-4 mb-2">Push Notifications</h2>
        <p className="text-sm text-gray-500 mb-3">
          These are delivered via SMS to your mobile phone.
        </p>

        {/* Radio Options */}
        <div className="flex flex-col gap-3 ml-2">
          <label className="flex gap-2 items-center">
            <input
              type="radio"
              name="mode"
              value="everything"
              checked={formData.mode === "everything"}
              onChange={handleChange}
            />
            Everything
          </label>

          <label className="flex gap-2 items-center">
            <input
              type="radio"
              name="mode"
              value="same as email"
              checked={formData.mode === "same as email"}
              onChange={handleChange}
            />
            Same as email
          </label>

          <label className="flex gap-2 items-center">
            <input
              type="radio"
              name="mode"
              value="no push notification"
              checked={formData.mode === "no push notification"}
              onChange={handleChange}
            />
            No push notifications
          </label>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Save
        </button>
      </form>
    </div>
  );
}
