const heading = React.createElement(
  "h1",
  { id: "h1", xyz: "abc" },
  "hello world from react",
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
