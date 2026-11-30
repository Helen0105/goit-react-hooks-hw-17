function ContactForm({
  name,
  number,
  handleNameChange,
  handleNumberChange,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          required
          value={name}
          onChange={handleNameChange}
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          name="number"
          required
          value={number}
          onChange={handleNumberChange}
        />
      </label>

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;