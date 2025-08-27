import React, { useState, useCallback } from "react";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log("Form Data:", formData);
    },
    [formData]
  );

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Email:</label><br />
        <input type="email" name="email" value={formData.email} onChange={handleChange}/><br />
        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange}/><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
