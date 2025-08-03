import React from "react";

const Trash = () => {
  return (
    <div className="trash-box">
      <div>
        <h3>Trashed Tasks</h3>
        <div className="rest-del">
            <p>Restore All</p>
            <p>Delete All</p>
        </div>
      </div>
    </div>
  );
};

export default Trash;
