import React, { useEffect, useState } from "react";

export default function CharacterStats({ text }) {
  // State for character count
  const [count, setCount] = useState(0);

  // Update count whenever text changes
  useEffect(() => {
    setCount(text.length);
  }, [text]);

  return (
    <div className="stats-box">
      <h2>Character Count: {count}</h2>

      {/* Warning Message */}
      {count > 100 && (
        <p className="warning">
          Warning: Character limit exceeded!
        </p>
      )}
    </div>
  );
}