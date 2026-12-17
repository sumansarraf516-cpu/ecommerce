import { useState } from "react";

function Aboutpage() {
  const [showStory, setShowStory] = useState("false");
  const clickfunction = () => {
    setShowStory("true");
  };

  const closeStory = () => {
    setShowStory("false");
  };
  return (
    <div>
      <div>
        <h1>aboutus</h1>
        <p>Learn more about our company and our mission</p>
      </div>
      <button onClick={clickfunction}>our story</button>
      {showStory === "true" && (
        <>
          <p>This is our story</p>
          <button onClick={closeStory}>close our story</button>
        </>
      )}
    </div>
  );
}
export default Aboutpage
