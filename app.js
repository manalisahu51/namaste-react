// const heading= React.createElement("h1",{id:"heading"},"Hello Namaste")
//     const root =ReactDOM.createRoot(document.getElementById("root"));
//     root.render(heading);

const parent = React.createElement("div", { id: "parent" }, 
[    React.createElement("div", { id: "child" }, 
      [React.createElement("h1", { id: "h1" }, "h1 Hello Namaste"),
      React.createElement("h2", { id: "h2" }, "h2 Hello Namaste"),
      React.createElement("h3", { id: "h3" }, "h3 Hello Namaste")]
    ),
    React.createElement("div", { id: "child2" }, 
      [React.createElement("h1", { id: "h1" }, "h1 Hello Namaste"),
      React.createElement("h2", { id: "h2" }, "h2 Hello Namaste"),
      React.createElement("h3", { id: "h3" }, "h3 Hello Namaste")]
    )]
  );

      const root =ReactDOM.createRoot(document.getElementById("root"));
      root.render(parent);

      console.log(parent);