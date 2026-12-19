const PersonForm = ({ onSubmit, onChangeName, onChangeNumber, newContact }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={newContact.name} onChange={onChangeName} />
      </div>
      <div>
        number: <input value={newContact.number} onChange={onChangeNumber} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

export default PersonForm;
