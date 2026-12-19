import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="page-shell empty-state"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>Nothing here <em>yet.</em></h1><Link className="primary-button" to="/">Back home</Link></main>;
}