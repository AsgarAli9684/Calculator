
const Display = ({value}) => {

  return (
    <div className="mt-4 d-flex justify-content-center align-items-center bg-dark text-white" style={{width:'320px'}}>
      <input
        type="text"
        value={value}
        placeholder="0"
        className="border border-2 shadow-lg text-end fs-3 p-2"
        readOnly
      />
    </div>
  );
};

export default Display;