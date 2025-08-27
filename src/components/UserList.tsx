import React, { useMemo } from "react";

export default function UserList() {
  const users = [
    { id: 1, name: "Nguyen A", age: 18 },
    { id: 2, name: "Nguyen B", age: 19 },
    { id: 3, name: "Nguyen C", age: 18 },
    { id: 4, name: "Nguyen D", age: 19 },
    { id: 5, name: "Nguyen E", age: 18 },
  ];

  const adultUsers = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div>
      <ul>
        {adultUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

