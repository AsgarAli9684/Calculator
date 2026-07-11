const Buttons = ({handleOnClick}) => {
  const buttons = [
    { label: "C", type: "action", class: "btn btn-danger" },
    { label: "DEL", type: "action", class: "btn btn-secondary" },
    { label: "%", type: "operator", class: "btn btn-warning" },
    { label: "÷", type: "operator", class: "btn btn-warning" },

    { label: "7", type: "number", class: "btn btn-light" },
    { label: "8", type: "number", class: "btn btn-light" },
    { label: "9", type: "number", class: "btn btn-light" },
    { label: "×", type: "operator", class: "btn btn-warning" },

    { label: "4", type: "number", class: "btn btn-light" },
    { label: "5", type: "number", class: "btn btn-light" },
    { label: "6", type: "number", class: "btn btn-light" },
    { label: "-", type: "operator", class: "btn btn-warning" },

    { label: "1", type: "number", class: "btn btn-light" },
    { label: "2", type: "number", class: "btn btn-light" },
    { label: "3", type: "number", class: "btn btn-light" },
    { label: "+", type: "operator", class: "btn btn-warning" },

    { label: "0", type: "number", class: "btn btn-light" },
    { label: ".", type: "number", class: "btn btn-light" },
    { label: "=", type: "action", class: "btn btn-success" },
  ];

  return (
    <div className="d-flex justify-content-center ">
      <div className="card p-3 shadow-lg" style={{ width: "320px" }}>
        
        <div
          className="d-grid gap-2"
          style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
        >
          {buttons.map((btn, index) => (
            <button
              key={index}
              className={btn.class}
              style={{
                height: "60px",
                fontSize: "18px",
                borderRadius: "10px"
              }}
             onClick={() =>{
              handleOnClick(btn)
             }}
             >
              {btn.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Buttons;