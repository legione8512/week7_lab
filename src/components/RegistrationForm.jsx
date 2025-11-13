// src/components/RegistrationForm.jsx
export default function RegistrationForm() {
    function handleSubmit(e) {
      e.preventDefault(); // stop the page from refreshing
  
      // 1. Create a FormData object from the submitted form
      const formData = new FormData(e.target);
  
      // 2. Extract the name and email values
      const name = formData.get("name");
      const email = formData.get("email");
  
      // Optional: see what’s in the form
      console.log("FormData entries:", Object.fromEntries(formData.entries()));
  
      // 3. Display them in an alert
      alert(`Submitted: ${name} — ${email}`);
    }
  
    return (
      <section style={{ padding: "1rem" }}>
        <h1>Registration</h1>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "0.5rem" }}>
            <label htmlFor="name">Name: </label>
            <input id="name" name="name" type="text" required />
          </div>
  
          <div style={{ marginBottom: "0.5rem" }}>
            <label htmlFor="email">Email: </label>
            <input id="email" name="email" type="email" required />
          </div>
  
          {/* Add more fields as needed, always with name="..." */}
  
          <button type="submit">Submit</button>
        </form>
      </section>
    );
  }
  