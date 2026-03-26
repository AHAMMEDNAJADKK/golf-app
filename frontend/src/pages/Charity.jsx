export default function Charity() {
  const charities = ["Education", "Health", "Food", "Child Care"];

  return (
    <div className="card">
      <h2>Select Charity</h2>
      {charities.map((c, i) => (
        <div key={i}>
          <input type="radio" name="charity" /> {c}
        </div>
      ))}
    </div>
  );
}