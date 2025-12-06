// базовый код для footer
// import "./Footer.css"

// export default function Footer(){
//     return(
//         <footer className="footer">
//             <p> # 2025 My Blog. разработан в учебных целях</p>
//         </footer>
//     )
// }

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3>Black Panther</h3>
          <p>Wakanda Forever. Exploring the heroes, culture and legacy of Wakanda.</p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/characters">Characters</a>
          <a href="/media">Media</a>
        </div>

        <div className="footer-section">
          <h4>Follow</h4>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Twitter</a>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Wakanda Studios — All Rights Reserved.
      </div>
    </footer>
  );
}
