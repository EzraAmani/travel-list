import { useState } from "react";

export function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    // prevents page from reloading
    e.preventDefault();
    //below is the guard clause that will stop submission if field is empty
    if (!description) return;
    //Creates a structured object with a unique ID
    const newItem = {
      description,
      quantity,
      packed: false,
      id: Date.now(),
    };
    //Resets the form inputs back to clear/default values
    onAddItems(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    // this form is an example of an controlled element
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍 trip?</h3>
      {/* here we create the dropdown menu of numbers 1-20*/}
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      {/* this is the input field listening for any changes in state */}
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></input>
      <button>Add</button>
    </form>
  );
}
