import React from "react";
import img from "./sanam.jpg";

export default function Footer() {
  return (
    <footer>
      <div className="shell">
        <strong>© {new Date().getFullYear()} Best Chef Food Recipes</strong>
        <details>
          <summary>Meet the developer</summary>
          <img src={img} alt="Sanam Maharjan"/> Sanam Maharjan · Software Engineer · Union City, Bay Area
        </details>
        <a href="https://github.com/sanamcha/best-chef-traning-react-app">GitHub</a>
        <a href="https://twitter.com/san_mhr">Twitter</a>
        <a href="mailto:mhr.sanam@gmail.com">Email</a>
      </div>
    </footer>
  );
}
