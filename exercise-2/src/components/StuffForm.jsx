import { useState } from "react";

export default function StuffForm({onAddStuff}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    onAddStuff(name, Number(price));
    setName("");
    setPrice("");
  }


  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search"
        placeholder="name"
        value={name} 
        onChange={(event) => setName(event.target.value)} />

      <p>Stuff price</p>
      <input type="search"
        placeholder="price"
        value={price}  
        onChange={(event) => setPrice(event.target.value)}/>

      <button>Add Stuff</button>
    </form>
  );
}
